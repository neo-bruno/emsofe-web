import { createVuetify } from "vuetify";
import { aliases, mdi } from "vuetify/iconsets/mdi";

const emsofeTheme = {
	dark: true,
	colors: {
		background: "#06172B",
		surface: "#0B2037",
		primary: "#E9B85D",
		secondary: "#F5CE82",
		success: "#10B981",
		error: "#EF4444",
		info: "#91A0B3",
	},
};

export default createVuetify({
	theme: {
		defaultTheme: "emsofeTheme",
		themes: {
			emsofeTheme,
		},
	},

	icons: {
		defaultSet: "mdi",
		aliases,
		sets: {
			mdi,
		},
	},

	defaults: {
		VBtn: {
			rounded: "lg",
			elevation: 0,
		},
		VCard: {
			rounded: "lg",
			elevation: 0,
		},
	},
});
