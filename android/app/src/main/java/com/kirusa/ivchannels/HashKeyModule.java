package com.kirusa.ivchannels;

import com.facebook.react.bridge.Callback;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;

import android.util.Log;

import java.util.ArrayList;

/**
 * This is a helper class to generate your message hash to be included in your SMS message.
 * <p>
 * Without the correct hash, your app won't recieve the message callback. This only needs to be
 * generated once per app and stored. Then you can remove this helper class from your code.
 */
public class HashKeyModule extends ReactContextBaseJavaModule {
    private final ReactApplicationContext reactContext;

    HashKeyModule(ReactApplicationContext context) {
        super(context);
        this.reactContext=context;
    }
    @Override
    public String getName() {
        return "HashKeyModule";
    }


    @ReactMethod
    public void getHashKeyEvent(Callback callback) {
        Log.d("HashKeyModule", "getHashKeyEvent called");
        AppSignatureHelper appSignatureHelperObj= new AppSignatureHelper(reactContext);
        ArrayList<String> appSignatures = appSignatureHelperObj.getAppSignatures();
         if (appSignatures != null && !appSignatures.isEmpty()) {
            callback.invoke(null, appSignatures.get(0));  // Return the first signature or customize as needed
        } else {
            callback.invoke("Failed to retrieve hash key", null);
        }
    }
}