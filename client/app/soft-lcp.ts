import {useEffect, useRef} from 'react';
import {useLocation} from 'react-router';

// ABANDONED as this got hairy very quickly
// Google is working on a soft LCP concept and has an experimental branch,
// this current branch uses it in dependencies, with attribution
interface RouteLCPData {
    value: number;
    route: string;
    timestamp: number;
    elementInfo?: string;
}

const routeLCPMap = new Map<string, RouteLCPData>();

interface SPAMetricsTrackerProps {
    onLCPUpdate?: (data: RouteLCPData) => void;
}

function SPAMetricsTracker({onLCPUpdate}: SPAMetricsTrackerProps = {}) {
    const location = useLocation();
    const observerRef = useRef<IntersectionObserver | null>(null);

    useEffect(() => {
        const routeChangeTime = performance.now();
        let largestSize = 0;
        let largestTime = 0;

        console.log(`🔄 Route changed to: ${location.pathname}`);

        // Track when large elements become visible after route change
        const checkLCP = () => {
            requestAnimationFrame(() => {
                // Find all images and large text blocks
                const candidates = document.querySelectorAll('img, video, [data-lcp], h1, h2, p, div');

                candidates.forEach((element) => {
                    const rect = element.getBoundingClientRect();
                    const size = rect.width * rect.height;

                    // Only consider visible elements in viewport
                    if (size > 0 && rect.top < window.innerHeight && rect.bottom > 0) {
                        if (size > largestSize) {
                            largestSize = size;
                            largestTime = performance.now() - routeChangeTime;

                            const lcpData: RouteLCPData = {
                                value: largestTime,
                                route: location.pathname,
                                timestamp: Date.now(),
                                elementInfo: `${element.tagName}${element.id ? '#' + element.id : ''}${element.className ? '.' + element.className.split(' ')[0] : ''}`
                            };

                            routeLCPMap.set(location.pathname, lcpData);

                            console.log(`📊 LCP Update for ${location.pathname}:`, {
                                value: `${largestTime.toFixed(2)}ms`,
                                size: `${size}px²`,
                                element: lcpData.elementInfo,
                            });

                            onLCPUpdate?.(lcpData);
                        }
                    }
                });
            });
        };

        // Check immediately
        checkLCP();

        // Check after images might load
        const timer = setTimeout(checkLCP, 100);
        const timer2 = setTimeout(checkLCP, 500);

        // Listen for image loads
        const handleLoad = () => checkLCP();
        document.querySelectorAll('img').forEach(img => {
            if (!img.complete) {
                img.addEventListener('load', handleLoad, {once: true});
            }
        });

        return () => {
            clearTimeout(timer);
            clearTimeout(timer2);
            console.log(`✅ Final LCP for ${location.pathname}: ${largestTime.toFixed(2)}ms`);
        };
    }, [location.pathname, onLCPUpdate]);

    return null;
}

export {SPAMetricsTracker, routeLCPMap};