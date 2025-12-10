import { NativeModules } from "react-native";

const RNZendeskChatModule = NativeModules.RNZendeskChatModule;

// react-native doesn't support method overloading for Java or Objective-C
// So this code implements the init method but makes sure to
// always call it with two defined parameters, passing null for the second as needed
// Reference: https://github.com/facebook/react-native/blob/07d090dbc6c46b8f3760dbd25dbe0540c18cb3f3/ReactAndroid/src/main/java/com/facebook/react/bridge/JavaModuleWrapper.java#L85-L86

// Add null check to prevent errors when native module is not linked
if (RNZendeskChatModule) {
	RNZendeskChatModule.init = (key, appId) => {
		return RNZendeskChatModule._initWith2Args(key, appId || null);
	};
} else {
	console.warn('RNZendeskChatModule is not available. Make sure the native module is properly linked.');
}

/**
 * TypeScript Documentation for this Module describes the available methods & parameters
 *
 * @see { ./RNZendeskChat.d.ts }
 */

// Create a fallback module if the native module is not available
const ZendeskChatFallback = {
	init: () => {
		console.warn('ZendeskChat.init called but native module is not available');
		return Promise.resolve();
	},
	startChat: () => {
		console.warn('ZendeskChat.startChat called but native module is not available');
		return Promise.resolve();
	},
	setVisitorInfo: () => {
		console.warn('ZendeskChat.setVisitorInfo called but native module is not available');
		return Promise.resolve();
	}
};

export default RNZendeskChatModule || ZendeskChatFallback;
