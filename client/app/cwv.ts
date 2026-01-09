import { onTTFB, onLCP, onINP, onCLS, onFCP } from 'web-vitals/attribution';

const softNavs = true;

onTTFB(metric => {
    console.log('TTFB inbound');
    console.dir(metric)
});

onINP(metric => {
    console.log('INP inbound');
    console.dir(metric)
}, { reportSoftNavs: softNavs});

onLCP(metric => {
    console.log('LCP inbound');
    console.dir(metric)
}, { reportSoftNavs: softNavs });

onCLS(metric => {
    console.log('CLS inbound');
    console.dir(metric)
}, { reportSoftNavs: softNavs});

onFCP(metric => {
    console.log('FCP inbound');
    console.dir(metric)
}, { reportSoftNavs: softNavs });
