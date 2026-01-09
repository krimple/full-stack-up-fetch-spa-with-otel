import { onTTFB, onLCP, onINP, onCLS, onFCP } from 'web-vitals/attribution';
import { } from './soft-lcp';

onTTFB(metric => {
    console.log('TTFB inbound');
    console.dir(metric)
});

onINP(metric => {
    console.log('INP inbound');
    console.dir(metric)
}, { reportSoftNavs: true});

onLCP(metric => {
    console.log('LCP inbound');
    console.dir(metric)
}, { reportSoftNavs: true });

onCLS(metric => {
    console.log('CLS inbound');
    console.dir(metric)
}, { reportSoftNavs: true });

onFCP(metric => {
    console.log('FCP inbound');
    console.dir(metric)
}, { reportSoftNavs: true });
