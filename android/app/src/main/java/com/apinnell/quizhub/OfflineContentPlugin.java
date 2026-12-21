package com.apinnell.quizhub;

import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.io.BufferedInputStream;
import java.io.BufferedOutputStream;
import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.nio.charset.StandardCharsets;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.zip.ZipEntry;
import java.util.zip.ZipInputStream;
import org.json.JSONArray;
import org.json.JSONObject;

@CapacitorPlugin(name = "OfflineContent")
public class OfflineContentPlugin extends Plugin {
    private static final String RELEASE_API =
        "https://api.github.com/repos/A-Pinnell/QuizHub/releases/latest";
    private static final long MAX_EXTRACTED_BYTES = 3L * 1024L * 1024L * 1024L;
    private final ExecutorService executor = Executors.newSingleThreadExecutor();

    @PluginMethod
    public void getOfflineStatus(PluginCall call) {
        try {
            JSONObject status = readInstalledStatus();
            JSObject result = new JSObject();
            result.put("installed", status != null);
            result.put("version", status == null ? JSONObject.NULL : status.optString("version"));
            call.resolve(result);
        } catch (Exception error) {
            call.reject("Unable to read offline files.", error);
        }
    }

    @PluginMethod
    public void uninstallOffline(PluginCall call) {
        executor.execute(() -> {
            File directory = new File(getContext().getFilesDir(), "offline-content");
            try {
                deleteTreeStrict(directory);
                call.resolve(new JSObject().put("installed", false));
            } catch (Exception error) {
                call.reject("Unable to uninstall offline files.", error);
            }
        });
    }

    @PluginMethod
    public void checkForUpdates(PluginCall call) {
        executor.execute(() -> {
            try {
                JSONObject release = fetchLatestRelease();
                JSObject result = new JSObject();
                result.put("latestVersion", release.getString("tag_name"));
                call.resolve(result);
            } catch (Exception error) {
                call.reject("Unable to check for QuizHub updates.", error);
            }
        });
    }

    @PluginMethod
    public void downloadOffline(PluginCall call) {
        executor.execute(() -> {
            File archive = new File(getContext().getCacheDir(), "offline-site.zip");
            File target = new File(getContext().getFilesDir(), "offline-content");
            File pending = new File(getContext().getFilesDir(), "offline-content.pending");
            File previous = new File(getContext().getFilesDir(), "offline-content.previous");
            try {
                JSONObject release = fetchLatestRelease();
                JSONObject siteAsset = findReleaseAsset(release, "offline-site.zip");
                long totalDownloadSize = siteAsset.getLong("size");
                downloadArchive(
                    siteAsset.getString("browser_download_url"),
                    archive,
                    0,
                    totalDownloadSize);
                emitProgress("extract", 0, 0);
                extractArchive(archive, pending, true, 0);
                JSONObject metadata = readMetadata(new File(pending, "version.json"));
                if (!release.getString("tag_name").equals(metadata.getString("version"))) {
                    throw new IOException("Downloaded offline version does not match the release.");
                }
                if (!new File(pending, "index.html").isFile()
                    || !new File(pending, "assets").isDirectory()) {
                    throw new IOException("Offline package is missing index.html or assets.");
                }
                replaceOfflineDirectory(pending, target, previous);
                call.resolve(new JSObject().put("installed", true));
            } catch (Exception error) {
                deleteTree(pending);
                call.reject("Unable to install the offline version.", error);
            } finally {
                if (archive.exists() && !archive.delete()) {
                    archive.deleteOnExit();
                }
            }
        });
    }

    private JSONObject readInstalledStatus() throws Exception {
        File directory = new File(getContext().getFilesDir(), "offline-content");
        File index = new File(directory, "index.html");
        File metadataFile = new File(directory, "version.json");
        if (!index.isFile()
            || !new File(directory, "assets").isDirectory()
            || !metadataFile.isFile()) return null;
        return readMetadata(metadataFile);
    }

    private JSONObject fetchLatestRelease() throws Exception {
        HttpURLConnection connection = openConnection(RELEASE_API);
        connection.setRequestProperty("Accept", "application/vnd.github+json");
        try (InputStream input = connection.getInputStream()) {
            return new JSONObject(readText(input));
        } finally {
            connection.disconnect();
        }
    }

    private JSONObject findReleaseAsset(JSONObject release, String assetName) throws Exception {
        JSONArray assets = release.getJSONArray("assets");
        for (int i = 0; i < assets.length(); i++) {
            JSONObject asset = assets.getJSONObject(i);
            if (assetName.equals(asset.optString("name"))) return asset;
        }
        throw new IOException("Latest release does not include " + assetName + ".");
    }

    private long downloadArchive(
        String sourceUrl,
        File archive,
        long receivedBefore,
        long total
    ) throws Exception {
        HttpURLConnection connection = openConnection(sourceUrl);
        connection.setInstanceFollowRedirects(true);
        if (connection.getResponseCode() < 200 || connection.getResponseCode() >= 300) {
            throw new IOException("Offline download failed with HTTP " + connection.getResponseCode());
        }
        try (InputStream input = new BufferedInputStream(connection.getInputStream());
             FileOutputStream output = new FileOutputStream(archive)) {
            byte[] buffer = new byte[64 * 1024];
            long received = 0;
            int count;
            while ((count = input.read(buffer)) != -1) {
                output.write(buffer, 0, count);
                received += count;
                emitProgress("download", receivedBefore + received, total);
            }
            return receivedBefore + received;
        } finally {
            connection.disconnect();
        }
    }

    private long extractArchive(
        File archive,
        File destination,
        boolean clearDestination,
        long previouslyExtractedBytes
    ) throws Exception {
        if (clearDestination) deleteTree(destination);
        if (!destination.mkdirs() && !destination.isDirectory()) {
            throw new IOException("Unable to create offline directory.");
        }
        String root = destination.getCanonicalPath() + File.separator;
        long totalBytes = previouslyExtractedBytes;
        int entries = 0;
        try (ZipInputStream input =
                 new ZipInputStream(new BufferedInputStream(new FileInputStream(archive)))) {
            ZipEntry entry;
            byte[] buffer = new byte[32 * 1024];
            while ((entry = input.getNextEntry()) != null) {
                if (++entries > 20000) throw new IOException("Offline package has too many files.");
                File outputFile = new File(destination, entry.getName());
                String canonical = outputFile.getCanonicalPath();
                if (!canonical.startsWith(root)) throw new IOException("Unsafe path in offline package.");
                if (entry.isDirectory()) {
                    if (!outputFile.mkdirs() && !outputFile.isDirectory()) {
                        throw new IOException("Unable to create offline directory.");
                    }
                } else {
                    File parent = outputFile.getParentFile();
                    if (parent == null || (!parent.mkdirs() && !parent.isDirectory())) {
                        throw new IOException("Unable to create offline file directory.");
                    }
                    try (BufferedOutputStream output = new BufferedOutputStream(
                             new FileOutputStream(outputFile))) {
                        int count;
                        while ((count = input.read(buffer)) != -1) {
                            totalBytes += count;
                            if (totalBytes > MAX_EXTRACTED_BYTES) {
                                throw new IOException("Offline package exceeds the 3 GB safety limit.");
                            }
                            output.write(buffer, 0, count);
                        }
                    }
                }
                input.closeEntry();
            }
        }
        return totalBytes;
    }

    private void replaceOfflineDirectory(File pending, File target, File previous) throws IOException {
        deleteTree(previous);
        if (target.exists() && !target.renameTo(previous)) {
            throw new IOException("Unable to back up the current offline version.");
        }
        if (!pending.renameTo(target)) {
            if (previous.exists() && !previous.renameTo(target)) {
                throw new IOException("Unable to restore the previous offline version.");
            }
            throw new IOException("Unable to activate the new offline version.");
        }
        deleteTree(previous);
    }

    private JSONObject readMetadata(File file) throws Exception {
        try (InputStream input = new FileInputStream(file)) {
            return new JSONObject(readText(input));
        }
    }

    private String readText(InputStream input) throws IOException {
        ByteArrayOutputStream output = new ByteArrayOutputStream();
        byte[] buffer = new byte[8192];
        int count;
        while ((count = input.read(buffer)) != -1) output.write(buffer, 0, count);
        return output.toString(StandardCharsets.UTF_8.name());
    }

    private HttpURLConnection openConnection(String address) throws IOException {
        HttpURLConnection connection = (HttpURLConnection) new URL(address).openConnection();
        connection.setConnectTimeout(20000);
        connection.setReadTimeout(120000);
        connection.setRequestProperty("User-Agent", "QuizHub-Android");
        return connection;
    }

    private void emitProgress(String phase, long received, long total) {
        getActivity().runOnUiThread(() -> {
            JSObject progress = new JSObject();
            progress.put("phase", phase);
            progress.put("received", received);
            progress.put("total", total);
            notifyListeners("downloadProgress", progress);
        });
    }

    private void deleteTree(File file) {
        if (!file.exists()) return;
        File[] children = file.listFiles();
        if (children != null) {
            for (File child : children) deleteTree(child);
        }
        if (!file.delete()) {
            android.util.Log.w("QuizHub", "Unable to remove temporary offline file: " + file);
        }
    }

    private void deleteTreeStrict(File file) throws IOException {
        if (!file.exists()) return;
        if (file.isDirectory()) {
            File[] children = file.listFiles();
            if (children == null) {
                throw new IOException("Unable to read offline directory.");
            }
            for (File child : children) deleteTreeStrict(child);
        }
        if (!file.delete() && file.exists()) {
            throw new IOException("Unable to remove offline file: " + file.getName());
        }
    }

    @Override
    protected void handleOnDestroy() {
        executor.shutdownNow();
        super.handleOnDestroy();
    }
}
