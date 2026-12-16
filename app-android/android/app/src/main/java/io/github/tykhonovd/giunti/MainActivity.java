package io.github.tykhonovd.giunti;

import android.content.ContentResolver;
import android.content.ContentValues;
import android.content.Intent;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Environment;
import android.provider.MediaStore;
import android.util.Base64;
import android.webkit.JavascriptInterface;
import android.webkit.WebView;
import androidx.activity.EdgeToEdge;
import com.getcapacitor.BridgeActivity;
import java.io.File;
import java.io.OutputStream;
import org.json.JSONObject;

public class MainActivity extends BridgeActivity {

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        EdgeToEdge.enable(this);
        WebView wv = bridge.getWebView();
        wv.getSettings().setTextZoom(100); // системный крупный шрифт ломал шапку
        wv.addJavascriptInterface(new GiuntiNative(), "GiuntiNative");
        handleAuth(getIntent());
    }

    @Override
    protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        handleAuth(intent);
    }

    /** giunti://auth?access_token=...&expires_in=... -> window.gNativeAuth(query) */
    private void handleAuth(Intent intent) {
        if (intent == null) return;
        Uri u = intent.getData();
        if (u == null || !"giunti".equals(u.getScheme())) return;
        String q = u.getEncodedQuery();
        if (q == null) q = u.getEncodedFragment();
        if (q == null) q = "";
        final String js = "window.gNativeAuth&&window.gNativeAuth(" + JSONObject.quote(q) + ")";
        final WebView wv = bridge.getWebView();
        wv.postDelayed(() -> wv.evaluateJavascript(js, null), 300);
    }

    public class GiuntiNative {
        @JavascriptInterface
        public String version() { return "1"; }

        /** saves a JPEG (base64) to DCIM/Giunti, visible in Gallery and to Google Photos */
        @JavascriptInterface
        public String saveJpeg(String b64, String name) {
            try {
                byte[] data = Base64.decode(b64, Base64.DEFAULT);
                ContentResolver cr = getContentResolver();
                ContentValues v = new ContentValues();
                v.put(MediaStore.Images.Media.DISPLAY_NAME, name);
                v.put(MediaStore.Images.Media.MIME_TYPE, "image/jpeg");
                v.put(MediaStore.Images.Media.DATE_TAKEN, System.currentTimeMillis());
                if (Build.VERSION.SDK_INT >= 29) {
                    v.put(MediaStore.Images.Media.RELATIVE_PATH, Environment.DIRECTORY_DCIM + "/Giunti");
                    v.put(MediaStore.Images.Media.IS_PENDING, 1);
                } else {
                    File dir = new File(Environment.getExternalStoragePublicDirectory(Environment.DIRECTORY_DCIM), "Giunti");
                    dir.mkdirs();
                    v.put(MediaStore.Images.Media.DATA, new File(dir, name).getAbsolutePath());
                }
                Uri uri = cr.insert(MediaStore.Images.Media.EXTERNAL_CONTENT_URI, v);
                if (uri == null) return "err:insert";
                try (OutputStream o = cr.openOutputStream(uri)) { o.write(data); }
                if (Build.VERSION.SDK_INT >= 29) {
                    ContentValues done = new ContentValues();
                    done.put(MediaStore.Images.Media.IS_PENDING, 0);
                    cr.update(uri, done, null, null);
                }
                return "ok";
            } catch (Exception e) {
                return "err:" + e.getMessage();
            }
        }

        /** opens a link in Chrome (Google sign-in does not work inside the app) */
        @JavascriptInterface
        public void openUrl(String url) {
            Intent i = new Intent(Intent.ACTION_VIEW, Uri.parse(url));
            i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
            startActivity(i);
        }
    }
}
