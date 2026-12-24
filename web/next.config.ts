import {NextConfig} from 'next';
import createNextIntlPlugin from 'next-intl/plugin';
 
const nextConfig: NextConfig = {
    async redirects() {
        // Proyek "Studio Bayangan" berganti nama; tautan lama tetap hidup.
        return [
            {source: "/projects/studio-bayangan", destination: "/projects/gasingo", permanent: true},
            {source: "/:locale(en|id)/projects/studio-bayangan", destination: "/:locale/projects/gasingo", permanent: true},
        ];
    },
    images: {
        remotePatterns: [new URL("https://cdn.sanity.io/**")]
    }
};
 
const withNextIntl = createNextIntlPlugin();
export default withNextIntl(nextConfig);