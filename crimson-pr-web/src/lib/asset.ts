/**
 * URL of a file in public/. In the WordPress build the files sit inside the plugin folder, and linking
 * to them there lets the web server send them directly instead of starting WordPress for every image.
 */
export const asset = (path: string) => `${process.env.NEXT_PUBLIC_ASSET_BASE ?? ""}${path}`;

/** True in the build that ships inside the WordPress plugin. */
export const onWordPress = Boolean(process.env.NEXT_PUBLIC_ASSET_BASE);
