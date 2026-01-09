# Core Web Vitals experimental branch notes

This branch represents research into various triggering aspects of CWV using the Google [Web Vitals](https://github.com/GoogleChrome/web-vitals/)  library
for a Single-page Application. 

We are only logging the output of each CWV event so we can see the raw output.

The events are pulled from the attribution components to match with what Honeycomb uses to assign
elements, etc, to the web vital.

## The attribution import -vs- the normal import

Honeycomb uses the attributions import for the callback methods. This adds an `attributions` property. 

Here is a sample of LCP event output with attribution:

``` 
{
    "name": "LCP",
    "value": 152,
    "rating": "good",
    "delta": 152,
    "entries": [
        {
            "name": "",
            "entryType": "largest-contentful-paint",
            "startTime": 152,
            "duration": 0,
            "size": 6912,
            "renderTime": 152,
            "loadTime": 0,
            "id": "",
            "url": ""
        }
    ],
    "id": "v5-1767970661882-3666840501546",
    "navigationType": "reload",
    "attribution": {
        "target": "html>body>div.p-8>div.flex.items-center.justify-between.mb-6>h1.font-bold.text-3xl",
        "timeToFirstByte": 58,
        "resourceLoadDelay": 0,
        "resourceLoadDuration": 0,
        "elementRenderDelay": 94,
        "navigationEntry": {
            "name": "http://localhost:5173/books",
            "entryType": "navigation",
            "startTime": 0,
            "duration": 173.7000000011176,
            "initiatorType": "navigation",
            "deliveryType": "",
            "nextHopProtocol": "http/1.1",
            "renderBlockingStatus": "non-blocking",
            "contentEncoding": "",
            "workerStart": 0,
            "workerRouterEvaluationStart": 0,
            "workerCacheLookupStart": 0,
            "workerMatchedSourceType": "",
            "workerFinalSourceType": "",
            "redirectStart": 0,
            "redirectEnd": 0,
            "fetchStart": 9.300000000745058,
            "domainLookupStart": 11.600000001490116,
            "domainLookupEnd": 11.600000001490116,
            "connectStart": 11.600000001490116,
            "secureConnectionStart": 0,
            "connectEnd": 12,
            "requestStart": 12.100000001490116,
            "responseStart": 58,
            "firstInterimResponseStart": 0,
            "finalResponseHeadersStart": 58,
            "responseEnd": 58.80000000074506,
            "transferSize": 40289,
            "encodedBodySize": 39989,
            "decodedBodySize": 39989,
            "responseStatus": 200,
            "serverTiming": [],
            "unloadEventStart": 103.80000000074506,
            "unloadEventEnd": 103.80000000074506,
            "domInteractive": 132,
            "domContentLoadedEventStart": 132,
            "domContentLoadedEventEnd": 132.30000000074506,
            "domComplete": 173.7000000011176,
            "loadEventStart": 173.7000000011176,
            "loadEventEnd": 173.7000000011176,
            "type": "reload",
            "redirectCount": 0,
            "activationStart": 0,
            "criticalCHRestart": 0,
            "notRestoredReasons": null
        },
        "lcpEntry": {
            "name": "",
            "entryType": "largest-contentful-paint",
            "startTime": 152,
            "duration": 0,
            "size": 6912,
            "renderTime": 152,
            "loadTime": 0,
            "id": "",
            "url": ""
        }
    }
}
```

## Single Page Apps - Soft LCPs

Given that normal Core Web Vitals does not report LCPs for SPA route changes, I've chosen to use the
experimental web-vitals [soft-lcps](https://github.com/GoogleChrome/web-vitals/tree/soft-navs) branch, which is supposed to reports LCPs as routes change. 

That said, when I try that approach, the CWVs only output on load.  For example, this doesn't do anything to output
additional LCPs, either with the standard import or the attribution one:

```
onLCP(metric => {
    console.log('LCP inbound');
    console.dir(metric)
}, { reportSoftNavs: true });
```

The core web vitals manual event listeners are in `./app/cwv.ts`, and are loaded in `./app/entry.client.tsx` 
as an import at the top of the script. 

Don't bother with `./soft-lcp.ts`, that was an attempt at generating manual telemetry around LCPs, but doing that yourself seems to be a canard.

## Seeing CWV activity

* Two terminals, run `npm run dev:client` and `npm run dev:server`
* Open a browser (Chrome is what I used), then open the console
* Browse to http://localhost:5173

### To see LCP:

* After page load, click anywhere in the page, the LCP emits

If you back off of the `reportSoftNavs` property you should see other CWV activities than the TTFB, FCP and eventual LCP.

