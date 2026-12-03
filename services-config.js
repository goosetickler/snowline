window.RESORT_SERVICES={
  "schemaVersion": 1,
  "resorts": {
    "ikon-ca-mammoth-mountain": {
      "name": "Mammoth Mountain",
      "roads": {
        "provider": "caltrans",
        "districts": [
          9
        ],
        "bounds": [
          -119.35,
          37.35,
          -118.25,
          38.05
        ],
        "coverage": "US-395 near Bishop–Lee Vining and SR-203 resort access. Highway notices cover the broader Caltrans region.",
        "routes": [
          {
            "id": "US-395",
            "number": "395",
            "label": "US-395",
            "regions": [
              "CENTRAL CALIFORNIA"
            ]
          },
          {
            "id": "SR-203",
            "number": "203",
            "label": "SR-203",
            "regions": [
              "CENTRAL CALIFORNIA"
            ]
          }
        ]
      },
      "cameras": {
        "provider": "sitecore-youtube",
        "catalogUrl": "https://www.mammothmountain.com/on-the-mountain/mammoth-webcam/the-summit",
        "fallbackUrl": "https://www.mammothmountain.com/on-the-mountain/mammoth-webcam"
      },
      "weather": {
        "provider": "noaa",
        "coordinates": [
          37.6402,
          -119.0205
        ],
        "endpoints": {
          "forecast": "https://api.weather.gov/gridpoints/REV/57,17/forecast",
          "forecastGridData": "https://api.weather.gov/gridpoints/REV/57,17"
        },
        "timeZone": "America/Los_Angeles"
      },
      "report": {
        "provider": "mtnpowder",
        "feedName": "Mammoth Mountain",
        "sourceUrl": "https://www.mammothmountain.com/on-the-mountain/mountain-report",
        "hoursUrl": "https://www.mammothmountain.com/on-the-mountain/hours-of-operation"
      },
      "coordinates": [
        37.6402,
        -119.0205
      ],
      "seasonStatus": {
        "state": "open",
        "checkedAt": "2026-11-21T17:10:00Z",
        "validUntil": "2026-11-23T17:10:00Z",
        "sourceUrl": "https://www.ikonpass.com/en/opening-closing-dates/",
        "sourceLabel": "Ikon Pass",
        "sourceUpdatedDate": "2026-11-20",
        "openingKind": "tentative",
        "openingTba": false
      },
      "availability": {
        "terrain": "local-map"
      }
    },
    "ikon-ca-bear-mountain": {
      "name": "Bear Mountain",
      "weather": {
        "provider": "noaa",
        "coordinates": [
          34.228,
          -116.86
        ],
        "endpoints": {
          "forecast": "https://api.weather.gov/gridpoints/SGX/78,78/forecast",
          "forecastGridData": "https://api.weather.gov/gridpoints/SGX/78,78"
        },
        "timeZone": "America/Los_Angeles"
      },
      "report": {
        "provider": "mtnpowder",
        "feedName": "Bear Mountain",
        "sourceUrl": "https://www.bigbearmountainresort.com/mountain-information",
        "reviewedHours": {
          "season": 2026,
          "checkedAt": "2026-12-01T04:43:04.252078+00:00",
          "validUntil": "2026-12-07T08:00:00Z",
          "sourceUrl": "https://www.bigbearmountainresort.com/hours",
          "label": "Published ski schedule · Date-specific November/December chairlift calendar",
          "segments": [
            {
              "validFrom": "2026-11-30T08:00:00+00:00",
              "validUntil": "2026-12-01T08:00:00+00:00",
              "label": "Published ski schedule · 9 AM–4 PM · 2026-11-30"
            },
            {
              "validFrom": "2026-12-01T08:00:00+00:00",
              "validUntil": "2026-12-02T08:00:00+00:00",
              "label": "Published ski schedule · 9 AM–4 PM · 2026-12-01"
            },
            {
              "validFrom": "2026-12-02T08:00:00+00:00",
              "validUntil": "2026-12-03T08:00:00+00:00",
              "label": "Published ski schedule · 9 AM–4 PM · 2026-12-02"
            },
            {
              "validFrom": "2026-12-03T08:00:00+00:00",
              "validUntil": "2026-12-04T08:00:00+00:00",
              "label": "Published ski schedule · 9 AM–4 PM · 2026-12-03"
            },
            {
              "validFrom": "2026-12-04T08:00:00+00:00",
              "validUntil": "2026-12-05T08:00:00+00:00",
              "label": "Published ski schedule · 9 AM–4 PM · 2026-12-04"
            },
            {
              "validFrom": "2026-12-05T08:00:00+00:00",
              "validUntil": "2026-12-06T08:00:00+00:00",
              "label": "Published ski schedule · 8:30 AM–4 PM · 2026-12-05"
            },
            {
              "validFrom": "2026-12-06T08:00:00+00:00",
              "validUntil": "2026-12-07T08:00:00+00:00",
              "label": "Published ski schedule · 8:30 AM–4 PM · 2026-12-06"
            }
          ]
        }
      },
      "roads": {
        "provider": "caltrans",
        "districts": [
          8
        ],
        "bounds": [
          -117.45,
          34.05,
          -116.65,
          34.5
        ],
        "coverage": "San Bernardino mountain approaches. Regional notices may include stretches beyond the resort.",
        "routes": [
          {
            "id": "SR-18",
            "number": "18",
            "label": "SR-18",
            "regions": [
              "SOUTHERN CALIFORNIA"
            ]
          },
          {
            "id": "SR-38",
            "number": "38",
            "label": "SR-38",
            "regions": [
              "SOUTHERN CALIFORNIA"
            ]
          },
          {
            "id": "SR-330",
            "number": "330",
            "label": "SR-330",
            "regions": [
              "SOUTHERN CALIFORNIA"
            ]
          }
        ]
      },
      "cameras": {
        "provider": "html-embeds",
        "catalogUrl": "https://www.bigbearmountainresort.com/webcams/bear-mountain",
        "fallbackUrl": "https://www.bigbearmountainresort.com/webcams/bear-mountain"
      },
      "coordinates": [
        34.228,
        -116.86
      ],
      "seasonStatus": {
        "state": "unknown",
        "checkedAt": "2026-11-21T17:10:00Z",
        "validUntil": "2026-11-23T17:10:00Z",
        "sourceUrl": "https://www.ikonpass.com/en/opening-closing-dates/",
        "sourceLabel": "Ikon Pass",
        "sourceUpdatedDate": "2026-11-20",
        "openingKind": "tentative",
        "openingTba": true
      },
      "availability": {
        "terrain": "local-map"
      }
    },
    "ikon-ca-snow-summit": {
      "name": "Snow Summit",
      "weather": {
        "provider": "noaa",
        "coordinates": [
          34.235,
          -116.889
        ],
        "endpoints": {
          "forecast": "https://api.weather.gov/gridpoints/SGX/77,79/forecast",
          "forecastGridData": "https://api.weather.gov/gridpoints/SGX/77,79"
        },
        "timeZone": "America/Los_Angeles"
      },
      "report": {
        "provider": "mtnpowder",
        "feedName": "Snow Summit",
        "sourceUrl": "https://www.bigbearmountainresort.com/mountain-information",
        "reviewedHours": {
          "season": 2026,
          "checkedAt": "2026-12-01T04:43:04.252078+00:00",
          "validUntil": "2026-12-07T08:00:00Z",
          "sourceUrl": "https://www.bigbearmountainresort.com/hours",
          "label": "Published ski schedule · Date-specific November/December chairlift calendar",
          "segments": [
            {
              "validFrom": "2026-11-30T08:00:00+00:00",
              "validUntil": "2026-12-01T08:00:00+00:00",
              "label": "Published ski schedule · 9 AM–4 PM · 2026-11-30"
            },
            {
              "validFrom": "2026-12-01T08:00:00+00:00",
              "validUntil": "2026-12-02T08:00:00+00:00",
              "label": "Published ski schedule · Closed · 2026-12-01"
            },
            {
              "validFrom": "2026-12-02T08:00:00+00:00",
              "validUntil": "2026-12-03T08:00:00+00:00",
              "label": "Published ski schedule · Closed · 2026-12-02"
            },
            {
              "validFrom": "2026-12-03T08:00:00+00:00",
              "validUntil": "2026-12-04T08:00:00+00:00",
              "label": "Published ski schedule · 9 AM–4 PM · 2026-12-03"
            },
            {
              "validFrom": "2026-12-04T08:00:00+00:00",
              "validUntil": "2026-12-05T08:00:00+00:00",
              "label": "Published ski schedule · 9 AM–4 PM · 2026-12-04"
            },
            {
              "validFrom": "2026-12-05T08:00:00+00:00",
              "validUntil": "2026-12-06T08:00:00+00:00",
              "label": "Published ski schedule · 8:30 AM–4 PM · 2026-12-05"
            },
            {
              "validFrom": "2026-12-06T08:00:00+00:00",
              "validUntil": "2026-12-07T08:00:00+00:00",
              "label": "Published ski schedule · 8:30 AM–4 PM · 2026-12-06"
            }
          ]
        }
      },
      "roads": {
        "provider": "caltrans",
        "districts": [
          8
        ],
        "bounds": [
          -117.45,
          34.05,
          -116.65,
          34.5
        ],
        "coverage": "San Bernardino mountain approaches. Regional notices may include stretches beyond the resort.",
        "routes": [
          {
            "id": "SR-18",
            "number": "18",
            "label": "SR-18",
            "regions": [
              "SOUTHERN CALIFORNIA"
            ]
          },
          {
            "id": "SR-38",
            "number": "38",
            "label": "SR-38",
            "regions": [
              "SOUTHERN CALIFORNIA"
            ]
          },
          {
            "id": "SR-330",
            "number": "330",
            "label": "SR-330",
            "regions": [
              "SOUTHERN CALIFORNIA"
            ]
          }
        ]
      },
      "cameras": {
        "provider": "html-embeds",
        "catalogUrl": "https://www.bigbearmountainresort.com/webcams/snow-summit",
        "fallbackUrl": "https://www.bigbearmountainresort.com/webcams/snow-summit"
      },
      "coordinates": [
        34.235,
        -116.889
      ],
      "seasonStatus": {
        "state": "unknown",
        "checkedAt": "2026-11-21T17:10:00Z",
        "validUntil": "2026-11-23T17:10:00Z",
        "sourceUrl": "https://www.ikonpass.com/en/opening-closing-dates/",
        "sourceLabel": "Ikon Pass",
        "sourceUpdatedDate": "2026-11-20",
        "openingKind": "tentative",
        "openingTba": true
      },
      "availability": {
        "terrain": "local-map"
      }
    },
    "ikon-ca-snow-valley": {
      "name": "Snow Valley",
      "weather": {
        "provider": "noaa",
        "coordinates": [
          34.224,
          -117.036
        ],
        "endpoints": {
          "forecast": "https://api.weather.gov/gridpoints/SGX/72,79/forecast",
          "forecastGridData": "https://api.weather.gov/gridpoints/SGX/72,79"
        },
        "timeZone": "America/Los_Angeles"
      },
      "report": {
        "provider": "mtnpowder",
        "feedName": "Snow Valley",
        "sourceUrl": "https://www.bigbearmountainresort.com/mountain-information",
        "statusNotice": {
          "sourceUrl": "https://www.bigbearmountainresort.com/hours",
          "openingDate": "2026-12-04",
          "closureFrom": "2026-11-30T08:00:00Z",
          "closureUntil": "2026-12-04T08:00:00Z",
          "confirmPattern": "Chairlift Hours for December 2026.{0,850}1 Valley Closed.{0,350}2 Valley Closed.{0,350}3 Valley Closed.{0,350}4 Valley 9AM-4PM",
          "overrideStatus": true,
          "note": "Official calendar: Snow Valley closed Nov30–Dec3; next scheduled operation Dec4,9 AM–4 PM. Weather/operations may change."
        },
        "hoursUrl": "https://www.bigbearmountainresort.com/hours",
        "hoursSchedule": {
          "season": 2026,
          "validFrom": "2026-11-30T08:00:00Z",
          "validUntil": "2026-12-07T08:00:00Z",
          "pattern": "Chairlift Hours for December 2026.{0,1300}4 Valley 9AM-4PM.{0,150}5 Valley 8:30AM-4PM.{0,150}6 Valley 8:30AM-4PM",
          "label": "Nov30–Dec3 closed; Dec4,9 AM–4 PM; Dec5–6,8:30 AM–4 PM. Official calendar; subject to change."
        }
      },
      "roads": {
        "provider": "caltrans",
        "districts": [
          8
        ],
        "bounds": [
          -117.45,
          34.05,
          -116.65,
          34.5
        ],
        "coverage": "San Bernardino mountain approaches. Regional notices may include stretches beyond the resort.",
        "routes": [
          {
            "id": "SR-18",
            "number": "18",
            "label": "SR-18",
            "regions": [
              "SOUTHERN CALIFORNIA"
            ]
          },
          {
            "id": "SR-38",
            "number": "38",
            "label": "SR-38",
            "regions": [
              "SOUTHERN CALIFORNIA"
            ]
          },
          {
            "id": "SR-330",
            "number": "330",
            "label": "SR-330",
            "regions": [
              "SOUTHERN CALIFORNIA"
            ]
          }
        ]
      },
      "cameras": {
        "provider": "html-embeds",
        "catalogUrl": "https://www.bigbearmountainresort.com/webcams/snow-valley",
        "fallbackUrl": "https://www.bigbearmountainresort.com/webcams/snow-valley"
      },
      "coordinates": [
        34.224,
        -117.036
      ],
      "seasonStatus": {
        "state": "unknown",
        "checkedAt": "2026-11-21T17:10:00Z",
        "validUntil": "2026-11-23T17:10:00Z",
        "sourceUrl": "https://www.ikonpass.com/en/opening-closing-dates/",
        "sourceLabel": "Ikon Pass",
        "sourceUpdatedDate": "2026-11-20",
        "openingKind": "tentative",
        "openingTba": true
      },
      "availability": {
        "terrain": "local-map"
      }
    },
    "ikon-ca-june-mountain": {
      "name": "June Mountain",
      "weather": {
        "provider": "noaa",
        "coordinates": [
          37.768,
          -119.09
        ],
        "endpoints": {
          "forecast": "https://api.weather.gov/gridpoints/REV/56,24/forecast",
          "forecastGridData": "https://api.weather.gov/gridpoints/REV/56,24"
        },
        "timeZone": "America/Los_Angeles"
      },
      "report": {
        "provider": "mtnpowder",
        "feedName": "June Mountain",
        "sourceUrl": "https://www.junemountain.com/mountain-information/mountain-report",
        "statusNotice": {
          "sourceUrl": "https://www.junemountain.com/things-to-do/opening-day",
          "timeZone": "America/Los_Angeles",
          "openingDate": "2026-12-19",
          "confirmPattern": "Opening Day is December 19, 2026",
          "estimated": true
        }
      },
      "roads": {
        "provider": "caltrans",
        "districts": [
          9
        ],
        "bounds": [
          -119.3,
          37.65,
          -118.8,
          38.15
        ],
        "coverage": "June Lake approaches via US-395 and SR-158; includes seasonal closures beyond the resort.",
        "routes": [
          {
            "id": "US-395",
            "number": "395",
            "label": "US-395",
            "regions": [
              "CENTRAL CALIFORNIA"
            ]
          },
          {
            "id": "SR-158",
            "number": "158",
            "label": "SR-158",
            "regions": [
              "CENTRAL CALIFORNIA"
            ]
          }
        ]
      },
      "cameras": {
        "provider": "html-embeds",
        "catalogUrl": "https://www.junemountain.com/mountain-information/live-cams",
        "fallbackUrl": "https://www.junemountain.com/mountain-information/live-cams"
      },
      "coordinates": [
        37.768,
        -119.09
      ],
      "seasonStatus": {
        "state": "preseason",
        "checkedAt": "2026-11-21T17:10:00Z",
        "validUntil": "2026-11-23T17:10:00Z",
        "sourceUrl": "https://www.ikonpass.com/en/opening-closing-dates/",
        "sourceLabel": "Ikon Pass",
        "sourceUpdatedDate": "2026-11-20",
        "openingKind": "tentative",
        "openingTba": false,
        "openingDate": "2026-12-19"
      },
      "availability": {
        "terrain": "local-map"
      }
    },
    "ikon-ca-palisades-tahoe": {
      "name": "Palisades Tahoe",
      "weather": {
        "provider": "noaa",
        "coordinates": [
          39.197,
          -120.235
        ],
        "endpoints": {
          "forecast": "https://api.weather.gov/gridpoints/REV/28,94/forecast",
          "forecastGridData": "https://api.weather.gov/gridpoints/REV/28,94"
        },
        "timeZone": "America/Los_Angeles"
      },
      "report": {
        "provider": "mtnpowder",
        "feedName": "Palisades Tahoe",
        "sourceUrl": "https://www.palisadestahoe.com/mountain-information/mountain-report",
        "hoursUrl": "https://www.palisadestahoe.com/mountain-information/hours-of-operation",
        "hoursSchedule": {
          "season": 2026,
          "pattern": "Lift Operations Chairlifts 9:00am - 4:00pm: Daily.{0,240}2026/27",
          "label": "9:00 AM–4:00 PM daily · chairlifts, Funitel, tram and Base to Base; conditions permitting"
        }
      },
      "roads": {
        "provider": "caltrans",
        "districts": [
          3
        ],
        "bounds": [
          -120.65,
          38.85,
          -120.05,
          39.5
        ],
        "coverage": "California approaches via I-80 and SR-89. Notices cover the broader Caltrans region.",
        "routes": [
          {
            "id": "I-80",
            "number": "80",
            "label": "I-80",
            "regions": [
              "NORTHERN CALIFORNIA"
            ]
          },
          {
            "id": "SR-89",
            "number": "89",
            "label": "SR-89",
            "regions": [
              "NORTHERN CALIFORNIA"
            ]
          }
        ]
      },
      "cameras": {
        "provider": "html-embeds",
        "catalogUrl": "https://www.palisadestahoe.com/mountain-information/webcams",
        "fallbackUrl": "https://www.palisadestahoe.com/mountain-information/webcams"
      },
      "coordinates": [
        39.197,
        -120.235
      ],
      "seasonStatus": {
        "state": "preseason",
        "checkedAt": "2026-11-21T17:10:00Z",
        "validUntil": "2026-11-23T17:10:00Z",
        "sourceUrl": "https://www.ikonpass.com/en/opening-closing-dates/",
        "sourceLabel": "Ikon Pass",
        "sourceUpdatedDate": "2026-11-20",
        "openingKind": "tentative",
        "openingTba": false,
        "openingDate": "2026-11-21"
      },
      "availability": {
        "terrain": "local-map"
      }
    },
    "ikon-ca-sierra-at-tahoe": {
      "name": "Sierra-at-Tahoe",
      "weather": {
        "provider": "noaa",
        "coordinates": [
          38.8,
          -120.08
        ],
        "endpoints": {
          "forecast": "https://api.weather.gov/gridpoints/STO/92,69/forecast",
          "forecastGridData": "https://api.weather.gov/gridpoints/STO/92,69"
        },
        "timeZone": "America/Los_Angeles"
      },
      "report": {
        "provider": "sierra-page",
        "sourceUrl": "https://sierraattahoe.com/weather-snow-report/",
        "hoursUrl": "https://sierraattahoe.com/hours-of-operation/",
        "hoursSchedule": {
          "season": 2026,
          "pattern": "2026/27.{0,1800}Lift Operations Monday-Friday: 9:00 a.m. &#8211; 4:00 p.m. Saturday-Sunday: 8:30 a.m. &#8211; 4:00 p.m.",
          "label": "Mon–Fri 9:00 AM–4:00 PM; weekends/peak dates 8:30 AM–4:00 PM. Peak dates: Nov 27–28, Dec 19–Jan 3, Jan 16–18, Feb 13–21; conditions permitting."
        }
      },
      "roads": {
        "provider": "caltrans",
        "districts": [
          3
        ],
        "bounds": [
          -120.7,
          38.65,
          -119.9,
          39.05
        ],
        "coverage": "California approaches via US-50 and SR-89. Nevada roads are not covered.",
        "routes": [
          {
            "id": "US-50",
            "number": "50",
            "label": "US-50",
            "regions": [
              "LAKE TAHOE",
              "SACRAMENTO"
            ]
          },
          {
            "id": "SR-89",
            "number": "89",
            "label": "SR-89",
            "regions": [
              "NORTHERN CALIFORNIA"
            ]
          }
        ]
      },
      "cameras": {
        "provider": "html-embeds",
        "catalogUrl": "https://sierraattahoe.com/live-cams/",
        "fallbackUrl": "https://sierraattahoe.com/live-cams/"
      },
      "coordinates": [
        38.8,
        -120.08
      ],
      "seasonStatus": {
        "state": "unknown",
        "checkedAt": "2026-11-21T17:10:00Z",
        "validUntil": "2026-11-23T17:10:00Z",
        "sourceUrl": "https://www.ikonpass.com/en/opening-closing-dates/",
        "sourceLabel": "Ikon Pass",
        "sourceUpdatedDate": "2026-11-20",
        "openingKind": "tentative",
        "openingTba": true
      },
      "availability": {
        "terrain": "local-map"
      }
    },
    "epic-ca-heavenly": {
      "name": "Heavenly",
      "weather": {
        "provider": "noaa",
        "coordinates": [
          38.93,
          -119.93
        ],
        "endpoints": {
          "forecast": "https://api.weather.gov/gridpoints/REV/36,80/forecast",
          "forecastGridData": "https://api.weather.gov/gridpoints/REV/36,80"
        },
        "timeZone": "America/Los_Angeles"
      },
      "report": {
        "provider": "vail-page",
        "sourceUrl": "https://www.skiheavenly.com/the-mountain/mountain-conditions/snow-and-weather-report.aspx",
        "liftsUrl": "https://www.skiheavenly.com/the-mountain/mountain-conditions/terrain-and-lift-status.aspx",
        "hoursUrl": "https://www.skiheavenly.com/explore-the-resort/about-the-resort/hours-of-operation.aspx",
        "hoursSchedule": {
          "season": 2026,
          "pattern": "open for the 2026/27 ski and ride season!.{0,80}7 days a week, 9am - 4pm",
          "label": "9:00 AM–4:00 PM daily · skiing/riding; conditions permitting"
        }
      },
      "roads": {
        "provider": "caltrans",
        "districts": [
          3
        ],
        "bounds": [
          -120.7,
          38.65,
          -119.9,
          39.05
        ],
        "coverage": "California approaches via US-50 and SR-89. Nevada roads are not covered.",
        "routes": [
          {
            "id": "US-50",
            "number": "50",
            "label": "US-50",
            "regions": [
              "LAKE TAHOE",
              "SACRAMENTO"
            ]
          },
          {
            "id": "SR-89",
            "number": "89",
            "label": "SR-89",
            "regions": [
              "NORTHERN CALIFORNIA"
            ]
          }
        ]
      },
      "cameras": {
        "provider": "html-embeds",
        "catalogUrl": "https://www.skiheavenly.com/the-mountain/mountain-conditions/mountain-cams.aspx",
        "fallbackUrl": "https://www.skiheavenly.com/the-mountain/mountain-conditions/mountain-cams.aspx"
      },
      "coordinates": [
        38.93,
        -119.93
      ],
      "seasonStatus": {
        "state": "unknown",
        "checkedAt": "2026-11-21T17:10:00Z",
        "validUntil": "2026-11-23T17:10:00Z",
        "sourceUrl": "https://www.onthesnow.com/epic-pass/projected-openings",
        "sourceLabel": "OnTheSnow · projected",
        "sourceUpdatedDate": null,
        "openingKind": "projected",
        "openingTba": false,
        "openingDate": "2026-11-20"
      },
      "availability": {
        "terrain": "local-map"
      }
    },
    "epic-ca-kirkwood": {
      "name": "Kirkwood",
      "weather": {
        "provider": "noaa",
        "coordinates": [
          38.685,
          -120.065
        ],
        "endpoints": {
          "forecast": "https://api.weather.gov/gridpoints/STO/91,63/forecast",
          "forecastGridData": "https://api.weather.gov/gridpoints/STO/91,63"
        },
        "timeZone": "America/Los_Angeles"
      },
      "report": {
        "provider": "vail-page",
        "sourceUrl": "https://www.kirkwood.com/the-mountain/mountain-conditions/snow-and-weather-report.aspx",
        "liftsUrl": "https://www.kirkwood.com/the-mountain/mountain-conditions/terrain-and-lift-status.aspx"
      },
      "roads": {
        "provider": "caltrans",
        "districts": [
          3,
          10
        ],
        "bounds": [
          -120.65,
          38.4,
          -119.7,
          38.95
        ],
        "coverage": "California approaches via SR-88 and SR-89. Notices cover the broader Caltrans region.",
        "routes": [
          {
            "id": "SR-88",
            "number": "88",
            "label": "SR-88",
            "regions": [
              "CENTRAL CALIFORNIA",
              "NORTHERN CALIFORNIA"
            ]
          },
          {
            "id": "SR-89",
            "number": "89",
            "label": "SR-89",
            "regions": [
              "NORTHERN CALIFORNIA"
            ]
          }
        ]
      },
      "cameras": {
        "provider": "html-embeds",
        "catalogUrl": "https://www.kirkwood.com/the-mountain/mountain-conditions/mountain-cams.aspx",
        "fallbackUrl": "https://www.kirkwood.com/the-mountain/mountain-conditions/mountain-cams.aspx"
      },
      "coordinates": [
        38.685,
        -120.065
      ],
      "seasonStatus": {
        "state": "unknown",
        "checkedAt": "2026-11-21T17:10:00Z",
        "validUntil": "2026-11-23T17:10:00Z",
        "sourceUrl": "https://www.onthesnow.com/epic-pass/projected-openings",
        "sourceLabel": "OnTheSnow · projected",
        "sourceUpdatedDate": null,
        "openingKind": "projected",
        "openingTba": false,
        "openingDate": "2026-12-04"
      },
      "availability": {
        "terrain": "local-map"
      }
    },
    "epic-ca-northstar-california": {
      "name": "Northstar California",
      "weather": {
        "provider": "noaa",
        "coordinates": [
          39.275,
          -120.121
        ],
        "endpoints": {
          "forecast": "https://api.weather.gov/gridpoints/REV/32,97/forecast",
          "forecastGridData": "https://api.weather.gov/gridpoints/REV/32,97"
        },
        "timeZone": "America/Los_Angeles"
      },
      "report": {
        "provider": "vail-page",
        "sourceUrl": "https://www.northstarcalifornia.com/the-mountain/mountain-conditions/snow-and-weather-report.aspx",
        "liftsUrl": "https://www.northstarcalifornia.com/the-mountain/mountain-conditions/terrain-and-lift-status.aspx",
        "hoursUrl": "https://www.northstarcalifornia.com/explore-the-resort/about-the-resort/hours-of-operation.aspx",
        "hoursSchedule": {
          "season": 2026,
          "pattern": "WINTER 26-27 LIFTS.{0,100}Big Springs Gondola Open Daily 8:30 a.m. - 4:00 p.m..{0,400}Vista Express Open Daily 9:00 a.m. - 4:00 p.m.",
          "label": "Big Springs Gondola 8:30 AM–4:00 PM; Vista, Arrow, Comstock and Big Easy 9:00 AM–4:00 PM. Highlands Gondola village transport 7:45 AM–8:00 PM; other lifts opening soon—check official status."
        }
      },
      "roads": {
        "provider": "caltrans",
        "districts": [
          3
        ],
        "bounds": [
          -120.65,
          39.05,
          -119.95,
          39.5
        ],
        "coverage": "California approaches via I-80 and SR-267. Notices cover the broader Caltrans region.",
        "routes": [
          {
            "id": "I-80",
            "number": "80",
            "label": "I-80",
            "regions": [
              "NORTHERN CALIFORNIA"
            ]
          },
          {
            "id": "SR-267",
            "number": "267",
            "label": "SR-267",
            "regions": [
              "NORTHERN CALIFORNIA"
            ]
          }
        ]
      },
      "cameras": {
        "provider": "html-embeds",
        "catalogUrl": "https://www.northstarcalifornia.com/the-mountain/mountain-conditions/mountain-cams.aspx",
        "fallbackUrl": "https://www.northstarcalifornia.com/the-mountain/mountain-conditions/mountain-cams.aspx"
      },
      "coordinates": [
        39.275,
        -120.121
      ],
      "seasonStatus": {
        "state": "unknown",
        "checkedAt": "2026-11-21T17:10:00Z",
        "validUntil": "2026-11-23T17:10:00Z",
        "sourceUrl": "https://www.onthesnow.com/epic-pass/projected-openings",
        "sourceLabel": "OnTheSnow · projected",
        "sourceUpdatedDate": null,
        "openingKind": "projected",
        "openingTba": false,
        "openingDate": "2026-11-20"
      },
      "availability": {
        "terrain": "local-map"
      }
    },
    "ikon-wa-crystal-mountain": {
      "name": "Crystal Mountain",
      "weather": {
        "provider": "noaa",
        "coordinates": [
          46.929,
          -121.504
        ],
        "endpoints": {
          "forecast": "https://api.weather.gov/gridpoints/SEW/144,31/forecast",
          "forecastGridData": "https://api.weather.gov/gridpoints/SEW/144,31"
        },
        "timeZone": "America/Los_Angeles"
      },
      "report": {
        "provider": "mtnpowder",
        "sourceUrl": "https://www.crystalmountainresort.com/the-mountain/mountain-report-and-webcams",
        "feedName": "Crystal Mountain",
        "statusNotice": {
          "sourceUrl": "https://www.crystalmountainresort.com/media/news/opening-day-2627",
          "openingDate": "2026-12-04",
          "timeZone": "America/Los_Angeles",
          "closureFrom": "2026-11-30T08:00:00Z",
          "closureUntil": "2026-12-04T08:00:00Z",
          "confirmPattern": "closed Monday[-–]Thursday as we reassess snow conditions for a potential reopening Friday, December 4",
          "overrideStatus": true,
          "note": "Closed November 30–December 3 after the limited opening weekend. Potential reopening December 4; snow and conditions permitting."
        }
      },
      "cameras": {
        "provider": "embed-list",
        "catalogUrl": "https://www.crystalmountainresort.com/the-mountain/mountain-report-and-webcams/webcams",
        "fallbackUrl": "https://www.crystalmountainresort.com/the-mountain/mountain-report-and-webcams/webcams",
        "cameras": [
          {
            "id": "crystal-mountain-0",
            "name": "Mt. Rainier",
            "embedUrl": "https://vauth.command.verkada.com/__v/crystal-mountain-resort/embed/html/b8c29e17-aa0d-4182-8f42-615ccc44a301/",
            "sourceUrl": "https://www.crystalmountainresort.com/the-mountain/mountain-report-and-webcams/webcams"
          },
          {
            "id": "crystal-mountain-1",
            "name": "Top of Chair 6",
            "embedUrl": "https://vauth.command.verkada.com/__v/crystal-mountain-resort/embed/html/f1bf4c8a-f709-44a7-ae9a-9be95e21a2c7/",
            "sourceUrl": "https://www.crystalmountainresort.com/the-mountain/mountain-report-and-webcams/webcams"
          },
          {
            "id": "crystal-mountain-2",
            "name": "Snow Stake",
            "embedUrl": "https://vauth.command.verkada.com/__v/crystal-mountain-resort/embed/html/78fb7824-8f99-4159-acec-c0a83873acd7/",
            "sourceUrl": "https://www.crystalmountainresort.com/the-mountain/mountain-report-and-webcams/webcams"
          }
        ]
      },
      "roads": {
        "provider": "wsdot",
        "label": "WSDOT",
        "passName": "Crystal to Greenwater SR 410",
        "coverage": "SR-410 from Greenwater to Crystal Mountain Boulevard. This is the resort approach, not the seasonally closed Chinook Pass. Crystal Mountain Boulevard is outside this WSDOT report.",
        "sourceUrl": "https://wsdot.com/travel/real-time/mountainpasses/crystal-to-greenwater",
        "routes": [
          {
            "id": "Crystal to Greenwater SR 410",
            "label": "Crystal to Greenwater SR 410"
          }
        ]
      },
      "coordinates": [
        46.929,
        -121.504
      ],
      "seasonStatus": {
        "state": "temporary-closed",
        "checkedAt": "2026-12-01T00:47:17.105673+00:00",
        "validUntil": "2026-12-04T08:00:00Z",
        "sourceUrl": "https://www.crystalmountainresort.com/media/news/opening-day-2627",
        "sourceLabel": "Crystal Mountain official update",
        "openingKind": "tentative",
        "openingDate": "2026-12-04",
        "estimatedReopening": true,
        "note": "Closed Nov 30–Dec 3 after the limited opening weekend. Potential reopening Dec 4; snow and conditions permitting."
      },
      "availability": {
        "terrain": "local-map"
      }
    },
    "ikon-wa-the-summit-at-snoqualmie": {
      "name": "The Summit at Snoqualmie",
      "weather": {
        "provider": "noaa",
        "coordinates": [
          47.418,
          -121.413
        ],
        "endpoints": {
          "forecast": "https://api.weather.gov/gridpoints/PDT/63,197/forecast",
          "forecastGridData": "https://api.weather.gov/gridpoints/PDT/63,197"
        },
        "timeZone": "America/Los_Angeles"
      },
      "report": {
        "provider": "reportpal-json",
        "sourceUrl": "https://www.summitatsnoqualmie.com/mountain-report",
        "feedUrl": "https://www.summitatsnoqualmie.com/api/reportpal?resortName=ss&useReportPal=true",
        "feedName": "Snoqualmie",
        "snowLocation": "Summit West",
        "excludeAreas": [
          "Alpental"
        ],
        "activityUrl": "https://www.summitatsnoqualmie.com/events/jib-zone",
        "activityNotice": {
          "from": "2026-11-30T08:00:00Z",
          "until": "2026-12-03T08:00:00Z",
          "pattern": "November 30.{0,20}December 2.{0,20}4:00 PM.{0,20}8:00 PM.{0,500}2026-27"
        },
        "preopeningNoticePattern": "season pass.{0,30}for the upcoming winter"
      },
      "cameras": {
        "provider": "embed-list",
        "catalogUrl": "https://www.summitatsnoqualmie.com/webcams",
        "fallbackUrl": "https://www.summitatsnoqualmie.com/webcams",
        "cameras": [
          {
            "id": "the-summit-at-snoqualmie-0",
            "name": "Silver Fir Base",
            "embedUrl": "https://camstreamer.com/embed/QOEw0n5iYoDuo29nGI2ROCZhB3nwB2KSF5jEPy99",
            "sourceUrl": "https://www.summitatsnoqualmie.com/webcams"
          },
          {
            "id": "the-summit-at-snoqualmie-1",
            "name": "Summit Central Top",
            "embedUrl": "https://camstreamer.com/embed/QmtJtO3Wu8E9ENHmhB7piw3WgETrtRAW18bz69ib",
            "sourceUrl": "https://www.summitatsnoqualmie.com/webcams"
          },
          {
            "id": "the-summit-at-snoqualmie-2",
            "name": "Summit West Base",
            "embedUrl": "https://camstreamer.com/embed/PZyoJBnQWsgYwwHoRAmjihHkxPi4lD8yZSOFkJZk",
            "sourceUrl": "https://www.summitatsnoqualmie.com/webcams"
          }
        ]
      },
      "roads": {
        "provider": "wsdot",
        "label": "WSDOT",
        "passName": "Snoqualmie Pass I-90",
        "coverage": "I-90 over Snoqualmie Pass. Resort access roads and parking are outside this WSDOT report.",
        "sourceUrl": "https://wsdot.com/travel/real-time/mountainpasses/Snoqualmie",
        "routes": [
          {
            "id": "Snoqualmie Pass I-90",
            "label": "Snoqualmie Pass I-90"
          }
        ]
      },
      "coordinates": [
        47.418,
        -121.413
      ],
      "seasonStatus": {
        "state": "unknown",
        "checkedAt": "2026-11-21T17:10:00Z",
        "validUntil": "2026-11-23T17:10:00Z",
        "sourceUrl": "https://www.ikonpass.com/en/opening-closing-dates/",
        "sourceLabel": "Ikon Pass",
        "sourceUpdatedDate": "2026-11-20",
        "openingKind": "tentative",
        "openingTba": true
      },
      "availability": {
        "terrain": "local-map"
      }
    },
    "ikon-wa-alpental": {
      "name": "Alpental",
      "weather": {
        "provider": "noaa",
        "coordinates": [
          47.446,
          -121.436
        ],
        "endpoints": {
          "forecast": "https://api.weather.gov/gridpoints/SEW/151,55/forecast",
          "forecastGridData": "https://api.weather.gov/gridpoints/SEW/151,55"
        },
        "timeZone": "America/Los_Angeles"
      },
      "report": {
        "provider": "reportpal-json",
        "sourceUrl": "https://www.summitatsnoqualmie.com/alpental/mountain-report",
        "feedUrl": "https://www.summitatsnoqualmie.com/api/reportpal?resortName=ss&useReportPal=true",
        "feedName": "Snoqualmie",
        "snowLocation": "Alpental",
        "area": "Alpental",
        "commentName": "Alpental Comment",
        "preopeningNoticePattern": "getting everything ready for opening day"
      },
      "cameras": {
        "provider": "embed-list",
        "catalogUrl": "https://www.summitatsnoqualmie.com/webcams",
        "fallbackUrl": "https://www.summitatsnoqualmie.com/webcams",
        "cameras": [
          {
            "id": "alpental-0",
            "name": "Alpental Base",
            "embedUrl": "https://camstreamer.com/embed/NGuSbRSJyOJLLfafRPZsW8AR5KwumAsKQehw7Gwy",
            "sourceUrl": "https://www.summitatsnoqualmie.com/webcams"
          },
          {
            "id": "alpental-1",
            "name": "Alpental Mid-Mountain",
            "embedUrl": "https://camstreamer.com/embed/1YTKigZZMcTdoGQChDNXgUCOKbiPlb1IpAszCo7p",
            "sourceUrl": "https://www.summitatsnoqualmie.com/webcams"
          },
          {
            "id": "alpental-2",
            "name": "Alpental Top",
            "embedUrl": "https://camstreamer.com/embed/a9V1ciODovvZjDVJ7ySHFMBhfRq5Z8Dhs4wYbBMw",
            "sourceUrl": "https://www.summitatsnoqualmie.com/webcams"
          }
        ]
      },
      "roads": {
        "provider": "wsdot",
        "label": "WSDOT",
        "passName": "Snoqualmie Pass I-90",
        "coverage": "I-90 over Snoqualmie Pass. Alpental Road and resort parking are outside this WSDOT report.",
        "sourceUrl": "https://wsdot.com/travel/real-time/mountainpasses/Snoqualmie",
        "routes": [
          {
            "id": "Snoqualmie Pass I-90",
            "label": "Snoqualmie Pass I-90"
          }
        ]
      },
      "coordinates": [
        47.446,
        -121.436
      ],
      "seasonStatus": {
        "state": "preseason",
        "checkedAt": "2026-11-21T16:00:00Z",
        "validUntil": "2026-11-23T16:00:00Z",
        "sourceUrl": "https://www.summitatsnoqualmie.com/alpental/mountain-report"
      },
      "availability": {
        "terrain": "local-map"
      }
    },
    "ikon-or-mt-bachelor": {
      "name": "Mt. Bachelor",
      "weather": {
        "provider": "noaa",
        "coordinates": [
          43.997,
          -121.678
        ],
        "endpoints": {
          "forecast": "https://api.weather.gov/gridpoints/PDT/23,40/forecast",
          "forecastGridData": "https://api.weather.gov/gridpoints/PDT/23,40"
        },
        "timeZone": "America/Los_Angeles"
      },
      "report": {
        "provider": "dor-markdown",
        "sourceUrl": "https://www.mtbachelor.com/the-mountain/mountain-report/",
        "feedUrl": "https://api.mtbachelor.com/api/v1/dor/agent-friendly/snow-reports",
        "liftsFeedUrl": "https://api.mtbachelor.com/api/v1/dor/lift-trail-report?alphabetical=true",
        "expectedLiftCount": 14,
        "allowSummerEntries": true,
        "timeZone": "America/Los_Angeles"
      },
      "cameras": {
        "provider": "embed-list",
        "catalogUrl": "https://www.mtbachelor.com/the-mountain/webcams/",
        "fallbackUrl": "https://www.mtbachelor.com/the-mountain/webcams/",
        "cameras": [
          {
            "id": "mt-bachelor-0",
            "name": "West Village Snow Stake",
            "embedUrl": "https://camstreamer.com/embed/yjcHJseJyObWi2YvoWLlmU8inSaI5aY19Jq6Hcoz",
            "sourceUrl": "https://www.mtbachelor.com/the-mountain/webcams/"
          },
          {
            "id": "mt-bachelor-1",
            "name": "Mid-Mountain Pine Marten Lodge",
            "embedUrl": "https://camstreamer.com/embed/UrNT6OriCimffScyTuLZhqgCZAtHSsjHZrgotFNU",
            "sourceUrl": "https://www.mtbachelor.com/the-mountain/webcams/"
          },
          {
            "id": "mt-bachelor-2",
            "name": "Top of Cloudchaser Lift",
            "embedUrl": "https://camstreamer.com/embed/7WfyGuaHvti06WYRCx5L1XdgpKWyxHqN0iaDpKR4",
            "sourceUrl": "https://www.mtbachelor.com/the-mountain/webcams/"
          }
        ]
      },
      "roads": {
        "provider": "tripcheck",
        "label": "ODOT",
        "coverage": "Century Drive / HWY372 from Bend toward Mt. Bachelor. Reports may cover specific mileposts; resort lots and other approach highways are not included.",
        "sourceUrl": "https://tripcheck.com/DynamicReports/Report/RoadConditions",
        "routes": [
          {
            "id": "HWY372",
            "label": "Century Drive · HWY372"
          }
        ]
      },
      "coordinates": [
        43.997,
        -121.678
      ],
      "seasonStatus": {
        "state": "preseason",
        "checkedAt": "2026-11-21T17:10:00Z",
        "validUntil": "2026-11-23T17:10:00Z",
        "sourceUrl": "https://www.ikonpass.com/en/opening-closing-dates/",
        "sourceLabel": "Ikon Pass",
        "sourceUpdatedDate": "2026-11-20",
        "openingKind": "tentative",
        "openingTba": false,
        "openingDate": "2026-12-04"
      },
      "availability": {
        "terrain": "local-map"
      }
    },
    "epic-wa-stevens-pass": {
      "name": "Stevens Pass",
      "weather": {
        "provider": "noaa",
        "coordinates": [
          47.744,
          -121.09
        ],
        "endpoints": {
          "forecast": "https://api.weather.gov/gridpoints/SEW/165,67/forecast",
          "forecastGridData": "https://api.weather.gov/gridpoints/SEW/165,67"
        },
        "timeZone": "America/Los_Angeles"
      },
      "report": {
        "provider": "vail-page",
        "sourceUrl": "https://www.stevenspass.com/the-mountain/mountain-conditions/weather-report",
        "liftsUrl": "https://www.stevenspass.com/the-mountain/mountain-conditions/lift-and-terrain-status.aspx",
        "statusNotice": {
          "sourceUrl": "https://news.vailresorts.com/stevens-pass-winter-2026-27",
          "openingDate": "2026-12-04",
          "timeZone": "America/Los_Angeles",
          "confirmPattern": "Target Opening Day: Friday, December 4, 2026, conditions permitting",
          "estimated": true,
          "note": "Resort target: December 4, conditions permitting. Not a confirmed operating day."
        }
      },
      "cameras": {
        "provider": "embed-list",
        "catalogUrl": "https://www.stevenspass.com/the-mountain/mountain-conditions/mountain-cams.aspx",
        "fallbackUrl": "https://www.stevenspass.com/the-mountain/mountain-conditions/mountain-cams.aspx",
        "cameras": [
          {
            "id": "stevens-pass-0",
            "name": "Snow Stake",
            "embedUrl": "https://player.brownrice.com/embed/stevenspasssnowstake",
            "sourceUrl": "https://www.stevenspass.com/the-mountain/mountain-conditions/mountain-cams.aspx"
          },
          {
            "id": "stevens-pass-1",
            "name": "Courtyard",
            "embedUrl": "https://player.brownrice.com/embed/stevenspasscourtyard",
            "sourceUrl": "https://www.stevenspass.com/the-mountain/mountain-conditions/mountain-cams.aspx"
          }
        ]
      },
      "roads": {
        "provider": "wsdot",
        "label": "WSDOT",
        "passName": "Stevens Pass US 2",
        "coverage": "US-2 over Stevens Pass. Resort parking and other approach highways are outside this WSDOT report.",
        "sourceUrl": "https://wsdot.com/travel/real-time/mountainpasses/10",
        "routes": [
          {
            "id": "Stevens Pass US 2",
            "label": "Stevens Pass US 2"
          }
        ]
      },
      "coordinates": [
        47.744,
        -121.09
      ],
      "seasonStatus": {
        "state": "unknown",
        "checkedAt": "2026-11-21T17:10:00Z",
        "validUntil": "2026-11-23T17:10:00Z",
        "sourceUrl": "https://www.onthesnow.com/epic-pass/projected-openings",
        "sourceLabel": "OnTheSnow · projected",
        "sourceUpdatedDate": null,
        "openingKind": "projected",
        "openingTba": false,
        "openingDate": "2026-12-04"
      },
      "availability": {
        "terrain": "local-map"
      }
    },
    "ikon-ak-alyeska-resort": {
      "name": "Alyeska Resort",
      "coordinates": [
        60.969,
        -149.098
      ],
      "weather": {
        "provider": "noaa",
        "coordinates": [
          60.969,
          -149.098
        ],
        "timeZone": "America/Anchorage",
        "coordinateNote": "Approximate resort base area; weather grid may represent a nearby elevation."
      },
      "report": {
        "provider": "link",
        "sourceUrl": "https://www.alyeskaresort.com/mountain-report-winter/"
      },
      "cameras": {
        "provider": "link",
        "catalogUrl": "https://www.alyeskaresort.com",
        "fallbackUrl": "https://www.alyeskaresort.com"
      },
      "roads": {
        "provider": "link",
        "label": "Alaska 511",
        "sourceLabel": "Open Alaska 511",
        "sourceUrl": "https://511.alaska.gov/",
        "coverage": "Official statewide/province road reports. Resort access roads and parking may be maintained separately; choose the roads on your route."
      },
      "availability": {
        "snowReport": "official-link",
        "cameras": "official-site",
        "terrain": "official-map",
        "roadConditions": "official-link"
      },
      "seasonStatus": {
        "state": "open",
        "checkedAt": "2026-12-01T01:39:28.347320+00:00",
        "validUntil": "2026-12-01T09:00:00Z",
        "sourceUrl": "https://www.alyeskaresort.com/mountain-report-winter/",
        "sourceLabel": "Alyeska official November30 report; manually verified",
        "openingKind": "confirmed",
        "note": "Limited Glacier Bowl Express skiing with Aerial Tram access; no beginner terrain. Manual official-source check expires at local midnight."
      }
    },
    "ikon-id-schweitzer": {
      "name": "Schweitzer",
      "coordinates": [
        48.368,
        -116.622
      ],
      "weather": {
        "provider": "noaa",
        "coordinates": [
          48.368,
          -116.622
        ],
        "timeZone": "America/Los_Angeles",
        "coordinateNote": "Approximate resort base area; weather grid may represent a nearby elevation."
      },
      "report": {
        "provider": "mtnpowder",
        "sourceUrl": "https://www.schweitzer.com/mountain-info/mountain-report",
        "feedName": "Schweitzer"
      },
      "cameras": {
        "provider": "html-embeds",
        "catalogUrl": "https://www.schweitzer.com/mountain-info/webcam",
        "fallbackUrl": "https://www.schweitzer.com/mountain-info/webcam"
      },
      "roads": {
        "provider": "idaho511",
        "label": "Idaho 511",
        "sourceLabel": "Open Idaho 511",
        "sourceUrl": "https://511.idaho.gov/",
        "coverage": "Official statewide/province road reports. Resort access roads and parking may be maintained separately; choose the roads on your route.",
        "coordinates": [
          48.368,
          -116.622
        ]
      },
      "availability": {
        "snowReport": "connected",
        "cameras": "discoverable",
        "terrain": "official-map",
        "roadConditions": "official-link"
      },
      "seasonStatus": {
        "state": "preseason",
        "checkedAt": "2026-11-21T17:10:00Z",
        "validUntil": "2026-11-23T17:10:00Z",
        "sourceUrl": "https://www.ikonpass.com/en/opening-closing-dates/",
        "sourceLabel": "Ikon Pass",
        "sourceUpdatedDate": "2026-11-20",
        "openingKind": "tentative",
        "openingTba": false,
        "openingDate": "2026-11-27"
      }
    },
    "ikon-id-sun-valley": {
      "name": "Sun Valley",
      "coordinates": [
        43.665,
        -114.412
      ],
      "weather": {
        "provider": "noaa",
        "coordinates": [
          43.665,
          -114.412
        ],
        "timeZone": "America/Denver",
        "coordinateNote": "Approximate resort base area; weather grid may represent a nearby elevation."
      },
      "report": {
        "provider": "holding-page",
        "sourceUrl": "https://www.sunvalley.com/the-mountain/mountain-report/",
        "area": "bald",
        "hoursUrl": "https://www.sunvalley.com/the-mountain/hours-of-operation/",
        "hoursSchedule": {
          "season": 2026,
          "pattern": "91st winter season.{0,350}open 7 days a week from 9am",
          "label": "9 AM–4 PM daily during winter operations; individual lift schedules vary."
        },
        "statusNotice": {
          "sourceUrl": "https://www.sunvalley.com/the-mountain/mountain-report/",
          "openPattern": "Open for the 91st Season"
        }
      },
      "cameras": {
        "provider": "html-embeds",
        "catalogUrl": "https://www.sunvalley.com/the-mountain/web-cams",
        "fallbackUrl": "https://www.sunvalley.com/the-mountain/web-cams"
      },
      "roads": {
        "provider": "idaho511",
        "label": "Idaho 511",
        "sourceLabel": "Open Idaho 511",
        "sourceUrl": "https://511.idaho.gov/",
        "coverage": "Official statewide/province road reports. Resort access roads and parking may be maintained separately; choose the roads on your route.",
        "coordinates": [
          43.665,
          -114.412
        ]
      },
      "availability": {
        "snowReport": "official-link",
        "cameras": "discoverable",
        "terrain": "official-map",
        "roadConditions": "official-link"
      },
      "seasonStatus": {
        "state": "preseason",
        "checkedAt": "2026-11-21T17:10:00Z",
        "validUntil": "2026-11-23T17:10:00Z",
        "sourceUrl": "https://www.ikonpass.com/en/opening-closing-dates/",
        "sourceLabel": "Ikon Pass",
        "sourceUpdatedDate": "2026-11-20",
        "openingKind": "tentative",
        "openingTba": false,
        "openingDate": "2026-11-26"
      }
    },
    "ikon-id-dollar-mountain": {
      "name": "Dollar Mountain",
      "coordinates": [
        43.681,
        -114.349
      ],
      "weather": {
        "provider": "noaa",
        "coordinates": [
          43.681,
          -114.349
        ],
        "timeZone": "America/Denver",
        "coordinateNote": "Approximate resort base area; weather grid may represent a nearby elevation."
      },
      "report": {
        "provider": "holding-page",
        "sourceUrl": "https://www.sunvalley.com/the-mountain/mountain-report/",
        "area": "dollar",
        "statusNotice": {
          "sourceUrl": "https://www.sunvalley.com/the-mountain/hours-of-operation/",
          "timeZone": "America/Denver",
          "season": 2026,
          "preopeningPattern": "Dollar Mountain will reopen in December",
          "note": "Planned for December2026; exact day not announced. Bald Mountain status is separate."
        },
        "hoursUrl": "https://www.sunvalley.com/the-mountain/hours-of-operation/",
        "hoursSchedule": {
          "season": 2026,
          "pattern": "Dollar Mountain will reopen in December.{0,250}9am",
          "label": "Planned after Dollar opens in December:9 AM–4 PM daily. No exact opening day announced."
        }
      },
      "cameras": {
        "provider": "html-embeds",
        "catalogUrl": "https://www.sunvalley.com/the-mountain/web-cams",
        "fallbackUrl": "https://www.sunvalley.com/the-mountain/web-cams"
      },
      "roads": {
        "provider": "idaho511",
        "label": "Idaho 511",
        "sourceLabel": "Open Idaho 511",
        "sourceUrl": "https://511.idaho.gov/",
        "coverage": "Official statewide/province road reports. Resort access roads and parking may be maintained separately; choose the roads on your route.",
        "coordinates": [
          43.681,
          -114.349
        ]
      },
      "availability": {
        "snowReport": "official-link",
        "cameras": "discoverable",
        "terrain": "official-map",
        "roadConditions": "official-link"
      }
    },
    "ikon-ut-alta-ski-area": {
      "name": "Alta Ski Area",
      "coordinates": [
        40.588,
        -111.638
      ],
      "weather": {
        "provider": "noaa",
        "coordinates": [
          40.588,
          -111.638
        ],
        "timeZone": "America/Denver",
        "coordinateNote": "Approximate resort base area; weather grid may represent a nearby elevation."
      },
      "report": {
        "provider": "alta-page",
        "sourceUrl": "https://www.alta.com/weather",
        "liftsUrl": "https://www.alta.com/lift-terrain-status",
        "hoursUrl": "https://www.alta.com/about",
        "hoursSchedule": {
          "season": 2026,
          "pattern": "Lifts Open Daily.{0,60}9:15.{0,20}4:30",
          "label": "9:15 AM–4:30 PM daily · individual lifts vary"
        },
        "statusNotice": {
          "sourceUrl": "https://www.alta.com/",
          "openPattern": "89th Season.{0,250}all five lifts open daily"
        }
      },
      "cameras": {
        "provider": "link",
        "catalogUrl": "https://www.alta.com",
        "fallbackUrl": "https://www.alta.com"
      },
      "roads": {
        "provider": "udot",
        "label": "UDOT Traffic",
        "sourceLabel": "Open UDOT Traffic",
        "sourceUrl": "https://udottraffic.utah.gov/",
        "coverage": "Official statewide/province road reports. Resort access roads and parking may be maintained separately; choose the roads on your route.",
        "coordinates": [
          40.588,
          -111.638
        ]
      },
      "availability": {
        "snowReport": "official-link",
        "cameras": "official-site",
        "terrain": "local-map",
        "roadConditions": "official-link"
      },
      "seasonStatus": {
        "state": "preseason",
        "checkedAt": "2026-11-21T17:10:00Z",
        "validUntil": "2026-11-23T17:10:00Z",
        "sourceUrl": "https://www.ikonpass.com/en/opening-closing-dates/",
        "sourceLabel": "Ikon Pass",
        "sourceUpdatedDate": "2026-11-20",
        "openingKind": "tentative",
        "openingTba": false,
        "openingDate": "2026-11-20"
      }
    },
    "ikon-ut-brighton": {
      "name": "Brighton",
      "coordinates": [
        40.599,
        -111.583
      ],
      "weather": {
        "provider": "noaa",
        "coordinates": [
          40.599,
          -111.583
        ],
        "timeZone": "America/Denver",
        "coordinateNote": "Approximate resort base area; weather grid may represent a nearby elevation."
      },
      "report": {
        "provider": "reportpal-json",
        "sourceUrl": "https://www.brightonresort.com/conditions",
        "feedUrl": "https://www.brightonresort.com/api/reportpal?resortName=br&useReportPal=true",
        "timeZone": "America/Denver",
        "feedName": "Brighton",
        "snowLocation": "Brighton",
        "hoursUrl": "https://www.brightonresort.com/hours"
      },
      "cameras": {
        "provider": "link",
        "catalogUrl": "https://www.brightonresort.com",
        "fallbackUrl": "https://www.brightonresort.com"
      },
      "roads": {
        "provider": "udot",
        "label": "UDOT Traffic",
        "sourceLabel": "Open UDOT Traffic",
        "sourceUrl": "https://udottraffic.utah.gov/",
        "coverage": "Official statewide/province road reports. Resort access roads and parking may be maintained separately; choose the roads on your route.",
        "coordinates": [
          40.599,
          -111.583
        ]
      },
      "availability": {
        "snowReport": "official-link",
        "cameras": "official-site",
        "terrain": "local-map",
        "roadConditions": "official-link"
      },
      "seasonStatus": {
        "state": "unknown",
        "checkedAt": "2026-11-21T17:10:00Z",
        "validUntil": "2026-11-23T17:10:00Z",
        "sourceUrl": "https://www.ikonpass.com/en/opening-closing-dates/",
        "sourceLabel": "Ikon Pass",
        "sourceUpdatedDate": "2026-11-20",
        "openingKind": "tentative",
        "openingTba": true
      }
    },
    "ikon-ut-deer-valley-resort": {
      "name": "Deer Valley Resort",
      "coordinates": [
        40.637,
        -111.479
      ],
      "weather": {
        "provider": "noaa",
        "coordinates": [
          40.637,
          -111.479
        ],
        "timeZone": "America/Denver",
        "coordinateNote": "Approximate resort base area; weather grid may represent a nearby elevation."
      },
      "report": {
        "provider": "mtnpowder",
        "sourceUrl": "https://www.deervalley.com/explore-the-mountain/mountain-report",
        "feedName": "Deer Valley",
        "statusNotice": {
          "sourceUrl": "https://www.deervalley.com/discover-deer-valley/winter",
          "openingDate": "2026-12-05",
          "previewDate": "2026-12-02",
          "confirmPattern": "Saturday, December 5, 2026",
          "timeZone": "America/Denver",
          "note": "Public opening December 5. Deer Valley season-passholder days December 2–4; conditions permitting."
        }
      },
      "cameras": {
        "provider": "html-embeds",
        "catalogUrl": "https://www.deervalley.com/explore-the-mountain/webcams",
        "fallbackUrl": "https://www.deervalley.com/explore-the-mountain/webcams"
      },
      "roads": {
        "provider": "udot",
        "label": "UDOT Traffic",
        "sourceLabel": "Open UDOT Traffic",
        "sourceUrl": "https://udottraffic.utah.gov/",
        "coverage": "Official statewide/province road reports. Resort access roads and parking may be maintained separately; choose the roads on your route.",
        "coordinates": [
          40.637,
          -111.479
        ]
      },
      "availability": {
        "snowReport": "connected",
        "cameras": "discoverable",
        "terrain": "local-map",
        "roadConditions": "official-link"
      },
      "seasonStatus": {
        "state": "preseason",
        "checkedAt": "2026-11-21T17:10:00Z",
        "validUntil": "2026-11-23T17:10:00Z",
        "sourceUrl": "https://www.ikonpass.com/en/opening-closing-dates/",
        "sourceLabel": "Ikon Pass",
        "sourceUpdatedDate": "2026-11-20",
        "openingKind": "tentative",
        "openingTba": false,
        "openingDate": "2026-12-05"
      }
    },
    "ikon-ut-snowbasin": {
      "name": "Snowbasin",
      "coordinates": [
        41.216,
        -111.857
      ],
      "weather": {
        "provider": "noaa",
        "coordinates": [
          41.216,
          -111.857
        ],
        "timeZone": "America/Denver",
        "coordinateNote": "Approximate resort base area; weather grid may represent a nearby elevation."
      },
      "report": {
        "provider": "holding-page",
        "sourceUrl": "https://www.snowbasin.com/the-mountain/mountain-report/",
        "area": "snowbasin",
        "statusNotice": {
          "sourceUrl": "https://www.snowbasin.com/the-mountain/mountain-report/",
          "openPattern": "Opening weekend was a blast, and the season is just getting started"
        },
        "reviewedHours": {
          "season": 2026,
          "checkedAt": "2026-12-01T04:43:04.252078+00:00",
          "validUntil": "2026-12-08T04:43:04.252087+00:00",
          "sourceUrl": "https://www.snowbasin.com/about/faqs/",
          "label": "Published ski schedule · 9 AM–4 PM daily during winter"
        }
      },
      "cameras": {
        "provider": "html-embeds",
        "catalogUrl": "https://www.snowbasin.com/the-mountain/web-cams/",
        "fallbackUrl": "https://www.snowbasin.com/the-mountain/web-cams/"
      },
      "roads": {
        "provider": "udot",
        "label": "UDOT Traffic",
        "sourceLabel": "Open UDOT Traffic",
        "sourceUrl": "https://udottraffic.utah.gov/",
        "coverage": "Official statewide/province road reports. Resort access roads and parking may be maintained separately; choose the roads on your route.",
        "coordinates": [
          41.216,
          -111.857
        ]
      },
      "availability": {
        "snowReport": "official-link",
        "cameras": "discoverable",
        "terrain": "local-map",
        "roadConditions": "official-link"
      },
      "seasonStatus": {
        "state": "preseason",
        "checkedAt": "2026-11-21T17:10:00Z",
        "validUntil": "2026-11-23T17:10:00Z",
        "sourceUrl": "https://www.ikonpass.com/en/opening-closing-dates/",
        "sourceLabel": "Ikon Pass",
        "sourceUpdatedDate": "2026-11-20",
        "openingKind": "tentative",
        "openingTba": false,
        "openingDate": "2026-11-27"
      }
    },
    "ikon-ut-snowbird": {
      "name": "Snowbird",
      "coordinates": [
        40.581,
        -111.656
      ],
      "weather": {
        "provider": "noaa",
        "coordinates": [
          40.581,
          -111.656
        ],
        "timeZone": "America/Denver",
        "coordinateNote": "Approximate resort base area; weather grid may represent a nearby elevation."
      },
      "report": {
        "provider": "dor-markdown",
        "sourceUrl": "https://www.snowbird.com/the-mountain/mountain-report/current-conditions-weather/",
        "feedUrl": "https://api.snowbird.com/api/v1/dor/agent-friendly/snow-reports",
        "liftNames": [
          "Gadzoom",
          "Wilbere",
          "Chickadee",
          "Aerial Tram",
          "Little Cloud"
        ],
        "liftsFeedUrl": "https://api.snowbird.com/api/v1/dor/lift-trail-report?alphabetical=true",
        "excludeLiftNames": [
          "Peruvian Tunnel"
        ],
        "expectedLiftCount": 14,
        "reviewedHours": {
          "season": 2026,
          "checkedAt": "2026-12-01T04:43:04.252078+00:00",
          "validUntil": "2026-12-02T04:43:04.252078+00:00",
          "sourceUrl": "https://api.snowbird.com/api/v1/dor/lift-trail-report?alphabetical=true",
          "label": "Published ski schedule · Gadzoom 9 AM–4 PM; Tram/Little Cloud 9 AM–3:45 PM; Wilbere 9 AM–4:30 PM; Chickadee 9 AM–5 PM"
        }
      },
      "cameras": {
        "provider": "html-embeds",
        "catalogUrl": "https://www.snowbird.com/the-mountain/webcams/view-all-webcams/",
        "fallbackUrl": "https://www.snowbird.com/the-mountain/webcams/view-all-webcams/"
      },
      "roads": {
        "provider": "udot",
        "label": "UDOT Traffic",
        "sourceLabel": "Open UDOT Traffic",
        "sourceUrl": "https://udottraffic.utah.gov/",
        "coverage": "Official statewide/province road reports. Resort access roads and parking may be maintained separately; choose the roads on your route.",
        "coordinates": [
          40.581,
          -111.656
        ]
      },
      "availability": {
        "snowReport": "official-link",
        "cameras": "discoverable",
        "terrain": "local-map",
        "roadConditions": "official-link"
      },
      "seasonStatus": {
        "state": "preseason",
        "checkedAt": "2026-11-21T17:10:00Z",
        "validUntil": "2026-11-23T17:10:00Z",
        "sourceUrl": "https://www.ikonpass.com/en/opening-closing-dates/",
        "sourceLabel": "Ikon Pass",
        "sourceUpdatedDate": "2026-11-20",
        "openingKind": "tentative",
        "openingTba": false,
        "openingDate": "2026-11-27"
      }
    },
    "ikon-ut-solitude-mountain-resort": {
      "name": "Solitude Mountain Resort",
      "coordinates": [
        40.619,
        -111.591
      ],
      "weather": {
        "provider": "noaa",
        "coordinates": [
          40.619,
          -111.591
        ],
        "timeZone": "America/Denver",
        "coordinateNote": "Approximate resort base area; weather grid may represent a nearby elevation."
      },
      "report": {
        "provider": "mtnpowder",
        "sourceUrl": "https://www.solitudemountain.com",
        "feedName": "Solitude",
        "hoursUrl": "https://www.solitudemountain.com/mountain-and-village/mountain-information/hours-of-operation",
        "hoursSchedule": {
          "season": 2026,
          "pattern": "Winter 26/27 WINTER LIFT OPERATIONS.{0,400}Early Season",
          "label": "Early season: Apex/Moonbeam/Link/Eagle/Sunrise/Powderhorn9 AM–4 PM; Summit/Honeycomb9 AM–3:30 PM. Earlier8 AM starts are a separate future phase."
        }
      },
      "cameras": {
        "provider": "html-embeds",
        "catalogUrl": "https://www.solitudemountain.com/mountain-and-village/webcams",
        "fallbackUrl": "https://www.solitudemountain.com/mountain-and-village/webcams"
      },
      "roads": {
        "provider": "udot",
        "label": "UDOT Traffic",
        "sourceLabel": "Open UDOT Traffic",
        "sourceUrl": "https://udottraffic.utah.gov/",
        "coverage": "Official statewide/province road reports. Resort access roads and parking may be maintained separately; choose the roads on your route.",
        "coordinates": [
          40.619,
          -111.591
        ]
      },
      "availability": {
        "snowReport": "connected",
        "cameras": "discoverable",
        "terrain": "local-map",
        "roadConditions": "official-link"
      },
      "seasonStatus": {
        "state": "open",
        "checkedAt": "2026-11-21T17:10:00Z",
        "validUntil": "2026-11-23T17:10:00Z",
        "sourceUrl": "https://www.ikonpass.com/en/opening-closing-dates/",
        "sourceLabel": "Ikon Pass",
        "sourceUpdatedDate": "2026-11-20",
        "openingKind": "tentative",
        "openingTba": false
      }
    },
    "ikon-co-arapahoe-basin": {
      "name": "Arapahoe Basin",
      "coordinates": [
        39.642,
        -105.872
      ],
      "weather": {
        "provider": "noaa",
        "coordinates": [
          39.642,
          -105.872
        ],
        "timeZone": "America/Denver",
        "coordinateNote": "Approximate resort base area; weather grid may represent a nearby elevation."
      },
      "report": {
        "provider": "mtnpowder",
        "sourceUrl": "https://www.arapahoebasin.com/snow-report/",
        "feedName": "Arapahoe Basin",
        "reviewedHours": {
          "season": 2026,
          "checkedAt": "2026-12-01T04:43:04.252078+00:00",
          "validUntil": "2026-12-08T04:43:04.252087+00:00",
          "sourceUrl": "https://www.arapahoebasin.com/operating-hours-/",
          "label": "Published ski schedule · Mon–Fri 9 AM–4 PM; weekends/select holidays 8:30 AM–4 PM; some lifts close earlier"
        }
      },
      "cameras": {
        "provider": "html-embeds",
        "catalogUrl": "https://www.arapahoebasin.com/mountain-cams/",
        "fallbackUrl": "https://www.arapahoebasin.com/mountain-cams/"
      },
      "roads": {
        "provider": "cotrip",
        "label": "CDOT COtrip",
        "sourceLabel": "Open CDOT COtrip",
        "sourceUrl": "https://www.cotrip.org/",
        "coverage": "CDOT highway segments within approximately 35 km of this resort. This is not a full driving-route assessment; private access roads and parking may be maintained separately.",
        "coordinates": [
          39.642,
          -105.872
        ]
      },
      "availability": {
        "snowReport": "connected",
        "cameras": "discoverable",
        "terrain": "local-map",
        "roadConditions": "official-link"
      },
      "seasonStatus": {
        "state": "open",
        "checkedAt": "2026-11-21T17:10:00Z",
        "validUntil": "2026-11-23T17:10:00Z",
        "sourceUrl": "https://www.ikonpass.com/en/opening-closing-dates/",
        "sourceLabel": "Ikon Pass",
        "sourceUpdatedDate": "2026-11-20",
        "openingKind": "tentative",
        "openingTba": false
      }
    },
    "ikon-co-aspen-mountain": {
      "name": "Aspen Mountain",
      "coordinates": [
        39.187,
        -106.818
      ],
      "weather": {
        "provider": "noaa",
        "coordinates": [
          39.187,
          -106.818
        ],
        "timeZone": "America/Denver",
        "coordinateNote": "Approximate resort base area; weather grid may represent a nearby elevation."
      },
      "report": {
        "provider": "aspen-json",
        "sourceUrl": "https://www.aspensnowmass.com/four-mountains/aspen-mountain/snow-and-grooming-report",
        "feedUrl": "https://www.aspensnowmass.com/AspenSnowmass/SnowReport/Feed?mountain=AspenMountain",
        "reviewedHours": {
          "season": 2026,
          "checkedAt": "2026-12-01T04:43:04.252078+00:00",
          "validUntil": "2026-12-08T04:43:04.252087+00:00",
          "sourceUrl": "https://www.aspensnowmass.com/four-mountains/aspen-mountain/trail-maps",
          "label": "Published ski schedule · 9 AM–3:30 PM"
        }
      },
      "cameras": {
        "provider": "html-embeds",
        "catalogUrl": "https://www.aspensnowmass.com/four-mountains/aspen-mountain/mountain-cams",
        "fallbackUrl": "https://www.aspensnowmass.com/four-mountains/aspen-mountain/mountain-cams"
      },
      "roads": {
        "provider": "cotrip",
        "label": "CDOT COtrip",
        "sourceLabel": "Open CDOT COtrip",
        "sourceUrl": "https://www.cotrip.org/",
        "coverage": "CDOT highway segments within approximately 35 km of this resort. This is not a full driving-route assessment; private access roads and parking may be maintained separately.",
        "coordinates": [
          39.187,
          -106.818
        ]
      },
      "availability": {
        "snowReport": "official-link",
        "cameras": "discoverable",
        "terrain": "local-map",
        "roadConditions": "official-link"
      },
      "seasonStatus": {
        "state": "preseason",
        "checkedAt": "2026-11-21T17:10:00Z",
        "validUntil": "2026-11-23T17:10:00Z",
        "sourceUrl": "https://www.ikonpass.com/en/opening-closing-dates/",
        "sourceLabel": "Ikon Pass",
        "sourceUpdatedDate": "2026-11-20",
        "openingKind": "tentative",
        "openingTba": false,
        "openingDate": "2026-11-26"
      }
    },
    "ikon-co-aspen-highlands": {
      "name": "Aspen Highlands",
      "coordinates": [
        39.182,
        -106.856
      ],
      "weather": {
        "provider": "noaa",
        "coordinates": [
          39.182,
          -106.856
        ],
        "timeZone": "America/Denver",
        "coordinateNote": "Approximate resort base area; weather grid may represent a nearby elevation."
      },
      "report": {
        "provider": "aspen-json",
        "sourceUrl": "https://www.aspensnowmass.com/four-mountains/aspen-highlands/snow-and-grooming-report",
        "feedUrl": "https://www.aspensnowmass.com/AspenSnowmass/SnowReport/Feed?mountain=AspenHighlands"
      },
      "cameras": {
        "provider": "html-embeds",
        "catalogUrl": "https://www.aspensnowmass.com/four-mountains/aspen-highlands/mountain-cams",
        "fallbackUrl": "https://www.aspensnowmass.com/four-mountains/aspen-highlands/mountain-cams"
      },
      "roads": {
        "provider": "cotrip",
        "label": "CDOT COtrip",
        "sourceLabel": "Open CDOT COtrip",
        "sourceUrl": "https://www.cotrip.org/",
        "coverage": "CDOT highway segments within approximately 35 km of this resort. This is not a full driving-route assessment; private access roads and parking may be maintained separately.",
        "coordinates": [
          39.182,
          -106.856
        ]
      },
      "availability": {
        "snowReport": "official-link",
        "cameras": "discoverable",
        "terrain": "local-map",
        "roadConditions": "official-link"
      },
      "seasonStatus": {
        "state": "preseason",
        "checkedAt": "2026-11-21T17:10:00Z",
        "validUntil": "2026-11-23T17:10:00Z",
        "sourceUrl": "https://www.ikonpass.com/en/opening-closing-dates/",
        "sourceLabel": "Ikon Pass",
        "sourceUpdatedDate": "2026-11-20",
        "openingKind": "tentative",
        "openingTba": false,
        "openingDate": "2026-12-12"
      }
    },
    "ikon-co-buttermilk": {
      "name": "Buttermilk",
      "coordinates": [
        39.206,
        -106.861
      ],
      "weather": {
        "provider": "noaa",
        "coordinates": [
          39.206,
          -106.861
        ],
        "timeZone": "America/Denver",
        "coordinateNote": "Approximate resort base area; weather grid may represent a nearby elevation."
      },
      "report": {
        "provider": "aspen-json",
        "sourceUrl": "https://www.aspensnowmass.com/four-mountains/buttermilk/snow-and-grooming-report",
        "feedUrl": "https://www.aspensnowmass.com/AspenSnowmass/SnowReport/Feed?mountain=Buttermilk"
      },
      "cameras": {
        "provider": "html-embeds",
        "catalogUrl": "https://www.aspensnowmass.com/four-mountains/buttermilk/mountain-cams",
        "fallbackUrl": "https://www.aspensnowmass.com/four-mountains/buttermilk/mountain-cams"
      },
      "roads": {
        "provider": "cotrip",
        "label": "CDOT COtrip",
        "sourceLabel": "Open CDOT COtrip",
        "sourceUrl": "https://www.cotrip.org/",
        "coverage": "CDOT highway segments within approximately 35 km of this resort. This is not a full driving-route assessment; private access roads and parking may be maintained separately.",
        "coordinates": [
          39.206,
          -106.861
        ]
      },
      "availability": {
        "snowReport": "official-link",
        "cameras": "discoverable",
        "terrain": "local-map",
        "roadConditions": "official-link"
      },
      "seasonStatus": {
        "state": "preseason",
        "checkedAt": "2026-11-21T17:10:00Z",
        "validUntil": "2026-11-23T17:10:00Z",
        "sourceUrl": "https://www.ikonpass.com/en/opening-closing-dates/",
        "sourceLabel": "Ikon Pass",
        "sourceUpdatedDate": "2026-11-20",
        "openingKind": "tentative",
        "openingTba": false,
        "openingDate": "2026-12-12"
      }
    },
    "ikon-co-snowmass": {
      "name": "Snowmass",
      "coordinates": [
        39.209,
        -106.949
      ],
      "weather": {
        "provider": "noaa",
        "coordinates": [
          39.209,
          -106.949
        ],
        "timeZone": "America/Denver",
        "coordinateNote": "Approximate resort base area; weather grid may represent a nearby elevation."
      },
      "report": {
        "provider": "aspen-json",
        "sourceUrl": "https://www.aspensnowmass.com/four-mountains/snowmass/snow-and-grooming-report",
        "feedUrl": "https://www.aspensnowmass.com/AspenSnowmass/SnowReport/Feed?mountain=Snowmass",
        "reviewedHours": {
          "season": 2026,
          "checkedAt": "2026-12-01T04:43:04.252078+00:00",
          "validUntil": "2026-12-08T04:43:04.252087+00:00",
          "sourceUrl": "https://www.aspensnowmass.com/four-mountains/snowmass/trail-maps",
          "label": "Published ski schedule · 9 AM–3:30 PM"
        }
      },
      "cameras": {
        "provider": "html-embeds",
        "catalogUrl": "https://www.aspensnowmass.com/four-mountains/snowmass/mountain-cams",
        "fallbackUrl": "https://www.aspensnowmass.com/four-mountains/snowmass/mountain-cams"
      },
      "roads": {
        "provider": "cotrip",
        "label": "CDOT COtrip",
        "sourceLabel": "Open CDOT COtrip",
        "sourceUrl": "https://www.cotrip.org/",
        "coverage": "CDOT highway segments within approximately 35 km of this resort. This is not a full driving-route assessment; private access roads and parking may be maintained separately.",
        "coordinates": [
          39.209,
          -106.949
        ]
      },
      "availability": {
        "snowReport": "official-link",
        "cameras": "discoverable",
        "terrain": "local-map",
        "roadConditions": "official-link"
      },
      "seasonStatus": {
        "state": "preseason",
        "checkedAt": "2026-11-21T17:10:00Z",
        "validUntil": "2026-11-23T17:10:00Z",
        "sourceUrl": "https://www.ikonpass.com/en/opening-closing-dates/",
        "sourceLabel": "Ikon Pass",
        "sourceUpdatedDate": "2026-11-20",
        "openingKind": "tentative",
        "openingTba": false,
        "openingDate": "2026-11-26"
      }
    },
    "ikon-co-copper-mountain-resort": {
      "name": "Copper Mountain Resort",
      "coordinates": [
        39.501,
        -106.156
      ],
      "weather": {
        "provider": "noaa",
        "coordinates": [
          39.501,
          -106.156
        ],
        "timeZone": "America/Denver",
        "coordinateNote": "Approximate resort base area; weather grid may represent a nearby elevation."
      },
      "report": {
        "provider": "dor-markdown",
        "sourceUrl": "https://www.coppercolorado.com/the-mountain/conditions-weather/snow-report/",
        "feedUrl": "https://api.coppercolorado.com/api/v1/dor/agent-friendly/snow-reports",
        "liftsFeedUrl": "https://api.coppercolorado.com/api/v1/dor/lift-trail-report?alphabetical=true",
        "expectedLiftCount": 23
      },
      "cameras": {
        "provider": "html-embeds",
        "catalogUrl": "https://www.coppercolorado.com/the-mountain/webcams/",
        "fallbackUrl": "https://www.coppercolorado.com/the-mountain/webcams/",
        "catalogDataUrl": "https://www.coppercolorado.com/page-data/the-mountain/webcams/webcam-modal/page-data.json"
      },
      "roads": {
        "provider": "cotrip",
        "label": "CDOT COtrip",
        "sourceLabel": "Open CDOT COtrip",
        "sourceUrl": "https://www.cotrip.org/",
        "coverage": "CDOT highway segments within approximately 35 km of this resort. This is not a full driving-route assessment; private access roads and parking may be maintained separately.",
        "coordinates": [
          39.501,
          -106.156
        ]
      },
      "availability": {
        "snowReport": "official-link",
        "cameras": "discoverable",
        "terrain": "local-map",
        "roadConditions": "official-link"
      },
      "seasonStatus": {
        "state": "open",
        "checkedAt": "2026-11-21T17:10:00Z",
        "validUntil": "2026-11-23T17:10:00Z",
        "sourceUrl": "https://www.ikonpass.com/en/opening-closing-dates/",
        "sourceLabel": "Ikon Pass",
        "sourceUpdatedDate": "2026-11-20",
        "openingKind": "tentative",
        "openingTba": false
      }
    },
    "ikon-co-eldora-mountain-resort": {
      "name": "Eldora Mountain Resort",
      "coordinates": [
        39.938,
        -105.583
      ],
      "weather": {
        "provider": "noaa",
        "coordinates": [
          39.938,
          -105.583
        ],
        "timeZone": "America/Denver",
        "coordinateNote": "Approximate resort base area; weather grid may represent a nearby elevation."
      },
      "report": {
        "provider": "dor-markdown",
        "sourceUrl": "https://www.eldora.com/the-mountain/current-conditions/snow-report-weather/",
        "feedUrl": "https://api.eldora.com/api/v1/dor/agent-friendly/snow-reports",
        "liftNames": [
          "Alpenglow"
        ]
      },
      "cameras": {
        "provider": "html-embeds",
        "catalogUrl": "https://www.eldora.com/the-mountain/current-conditions/webcams/",
        "fallbackUrl": "https://www.eldora.com/the-mountain/current-conditions/webcams/",
        "catalogDataUrl": "https://www.eldora.com/page-data/the-mountain/current-conditions/webcams/page-data.json"
      },
      "roads": {
        "provider": "cotrip",
        "label": "CDOT COtrip",
        "sourceLabel": "Open CDOT COtrip",
        "sourceUrl": "https://www.cotrip.org/",
        "coverage": "CDOT highway segments within approximately 35 km of this resort. This is not a full driving-route assessment; private access roads and parking may be maintained separately.",
        "coordinates": [
          39.938,
          -105.583
        ]
      },
      "availability": {
        "snowReport": "official-link",
        "cameras": "discoverable",
        "terrain": "local-map",
        "roadConditions": "official-link"
      },
      "seasonStatus": {
        "state": "unknown",
        "checkedAt": "2026-11-21T17:10:00Z",
        "validUntil": "2026-11-23T17:10:00Z",
        "sourceUrl": "https://www.ikonpass.com/en/opening-closing-dates/",
        "sourceLabel": "Ikon Pass",
        "sourceUpdatedDate": "2026-11-20",
        "openingKind": "tentative",
        "openingTba": true
      }
    },
    "ikon-co-steamboat": {
      "name": "Steamboat",
      "coordinates": [
        40.458,
        -106.805
      ],
      "weather": {
        "provider": "noaa",
        "coordinates": [
          40.458,
          -106.805
        ],
        "timeZone": "America/Denver",
        "coordinateNote": "Approximate resort base area; weather grid may represent a nearby elevation."
      },
      "report": {
        "provider": "mtnpowder",
        "sourceUrl": "https://www.steamboat.com/the-mountain/mountain-report",
        "feedName": "Steamboat"
      },
      "cameras": {
        "provider": "html-embeds",
        "catalogUrl": "https://www.steamboat.com/the-mountain/live-cams",
        "fallbackUrl": "https://www.steamboat.com/the-mountain/live-cams",
        "fallbackCameras": [
          {
            "id": "lKc9xwndUK4",
            "name": "Mid-Mountain Snow Stake Cam",
            "sourceUrl": "https://www.youtube.com/watch?v=lKc9xwndUK4"
          },
          {
            "id": "oKKj_upaoCI",
            "name": "Steamboat Gondola Cam",
            "sourceUrl": "https://www.youtube.com/watch?v=oKKj_upaoCI"
          }
        ]
      },
      "roads": {
        "provider": "cotrip",
        "label": "CDOT COtrip",
        "sourceLabel": "Open CDOT COtrip",
        "sourceUrl": "https://www.cotrip.org/",
        "coverage": "CDOT highway segments within approximately 35 km of this resort. This is not a full driving-route assessment; private access roads and parking may be maintained separately.",
        "coordinates": [
          40.458,
          -106.805
        ]
      },
      "availability": {
        "snowReport": "connected",
        "cameras": "discoverable",
        "terrain": "local-map",
        "roadConditions": "official-link"
      },
      "seasonStatus": {
        "state": "preseason",
        "openingKind": "tentative",
        "openingDate": "2026-11-27",
        "checkedAt": "2026-11-22T16:30:00Z",
        "validUntil": "2026-11-24T16:30:00Z",
        "sourceUrl": "https://www.steamboat.com/the-mountain/live-cams",
        "note": "Official resort notice: Opening Day moved to Friday, November 27."
      }
    },
    "ikon-co-winter-park-resort": {
      "name": "Winter Park Resort",
      "coordinates": [
        39.886,
        -105.762
      ],
      "weather": {
        "provider": "noaa",
        "coordinates": [
          39.886,
          -105.762
        ],
        "timeZone": "America/Denver",
        "coordinateNote": "Approximate resort base area; weather grid may represent a nearby elevation."
      },
      "report": {
        "provider": "mtnpowder",
        "sourceUrl": "https://www.winterparkresort.com/the-mountain/mountain-report",
        "feedName": "Winter Park",
        "reviewedHours": {
          "season": 2026,
          "checkedAt": "2026-12-01T04:43:04.252078+00:00",
          "validUntil": "2026-12-08T04:43:04.252087+00:00",
          "sourceUrl": "https://www.winterparkresort.com/the-mountain/hours-of-operation",
          "label": "Published ski schedule · 9 AM–4 PM daily through Dec 4; from Dec 5 weekends 8 AM–4 PM, weekdays 9 AM–4 PM"
        }
      },
      "cameras": {
        "provider": "html-embeds",
        "catalogUrl": "https://www.winterparkresort.com/the-mountain/mountain-cams",
        "fallbackUrl": "https://www.winterparkresort.com/the-mountain/mountain-cams"
      },
      "roads": {
        "provider": "cotrip",
        "label": "CDOT COtrip",
        "sourceLabel": "Open CDOT COtrip",
        "sourceUrl": "https://www.cotrip.org/",
        "coverage": "CDOT highway segments within approximately 35 km of this resort. This is not a full driving-route assessment; private access roads and parking may be maintained separately.",
        "coordinates": [
          39.886,
          -105.762
        ]
      },
      "availability": {
        "snowReport": "connected",
        "cameras": "discoverable",
        "terrain": "local-map",
        "roadConditions": "official-link"
      },
      "seasonStatus": {
        "state": "open",
        "checkedAt": "2026-11-21T17:10:00Z",
        "validUntil": "2026-11-23T17:10:00Z",
        "sourceUrl": "https://www.ikonpass.com/en/opening-closing-dates/",
        "sourceLabel": "Ikon Pass",
        "sourceUpdatedDate": "2026-11-20",
        "openingKind": "tentative",
        "openingTba": false
      }
    },
    "ikon-mt-big-sky-resort": {
      "name": "Big Sky Resort",
      "coordinates": [
        45.286,
        -111.401
      ],
      "weather": {
        "provider": "noaa",
        "coordinates": [
          45.286,
          -111.401
        ],
        "timeZone": "America/Denver",
        "coordinateNote": "Approximate resort base area; weather grid may represent a nearby elevation."
      },
      "report": {
        "provider": "reportpal-json",
        "sourceUrl": "https://www.bigskyresort.com/current-conditions",
        "feedUrl": "https://www.bigskyresort.com/api/reportpal?resortName=bs&useReportPal=true",
        "feedName": "Big Sky",
        "snowLocation": "Big Sky Resort",
        "excludeScenicOnly": true
      },
      "cameras": {
        "provider": "html-embeds",
        "catalogUrl": "https://www.bigskyresort.com/current-conditions/webcams",
        "fallbackUrl": "https://www.bigskyresort.com/current-conditions/webcams"
      },
      "roads": {
        "provider": "link",
        "label": "Montana 511",
        "sourceLabel": "Open Montana 511",
        "sourceUrl": "https://www.511mt.net/",
        "coverage": "Official statewide/province road reports. Resort access roads and parking may be maintained separately; choose the roads on your route."
      },
      "availability": {
        "snowReport": "official-link",
        "cameras": "discoverable",
        "terrain": "official-map",
        "roadConditions": "official-link"
      },
      "seasonStatus": {
        "state": "preseason",
        "checkedAt": "2026-11-21T17:10:00Z",
        "validUntil": "2026-11-23T17:10:00Z",
        "sourceUrl": "https://www.ikonpass.com/en/opening-closing-dates/",
        "sourceLabel": "Ikon Pass",
        "sourceUpdatedDate": "2026-11-20",
        "openingKind": "tentative",
        "openingTba": false,
        "openingDate": "2026-11-25"
      }
    },
    "ikon-wy-jackson-hole-mountain-resort": {
      "name": "Jackson Hole Mountain Resort",
      "coordinates": [
        43.588,
        -110.827
      ],
      "weather": {
        "provider": "noaa",
        "coordinates": [
          43.588,
          -110.827
        ],
        "timeZone": "America/Denver",
        "coordinateNote": "Approximate resort base area; weather grid may represent a nearby elevation."
      },
      "report": {
        "provider": "jackson-json",
        "sourceUrl": "https://www.jacksonhole.com/mountain-report",
        "feedUrl": "https://jacksonhole-prod.zaneray.com/api/all.json",
        "hoursUrl": "https://www.jacksonhole.com/mountain-report",
        "hoursSchedule": {
          "season": 2026,
          "pattern": "Winter 2026-27 Season: November 27, 2026.{0,30}2027 Aerial Tram 9am - 3:30pm Moose Creek 9am - 2:30pm Apres Vous 9am - 4pm",
          "label": "Most lifts 9:00 AM–4:00 PM; tram until 3:30 PM; Sublette/Thunder 9:15 AM–3:40 PM; Moose Creek until 2:30 PM. Apres Vous, Teewinot and Sweetwater open 8:30 AM weekends/holidays; conditions permitting. Granite Ridge Tow 9:00 AM–2:00 PM; Marmot 9:15 AM–4:00 PM."
        }
      },
      "cameras": {
        "provider": "html-embeds",
        "catalogUrl": "https://www.jacksonhole.com/live-mountain-cams",
        "fallbackUrl": "https://www.jacksonhole.com/live-mountain-cams"
      },
      "roads": {
        "provider": "link",
        "label": "WYDOT",
        "sourceLabel": "Open WYDOT",
        "sourceUrl": "https://www.wyoroad.info/",
        "coverage": "Official statewide/province road reports. Resort access roads and parking may be maintained separately; choose the roads on your route."
      },
      "availability": {
        "snowReport": "official-link",
        "cameras": "discoverable",
        "terrain": "official-map",
        "roadConditions": "official-link"
      },
      "seasonStatus": {
        "state": "preseason",
        "checkedAt": "2026-11-21T17:10:00Z",
        "validUntil": "2026-11-23T17:10:00Z",
        "sourceUrl": "https://www.ikonpass.com/en/opening-closing-dates/",
        "sourceLabel": "Ikon Pass",
        "sourceUpdatedDate": "2026-11-20",
        "openingKind": "tentative",
        "openingTba": false,
        "openingDate": "2026-11-27"
      }
    },
    "ikon-nm-taos-ski-valley": {
      "name": "Taos Ski Valley",
      "coordinates": [
        36.596,
        -105.454
      ],
      "weather": {
        "provider": "noaa",
        "coordinates": [
          36.596,
          -105.454
        ],
        "timeZone": "America/Denver",
        "coordinateNote": "Approximate resort base area; weather grid may represent a nearby elevation."
      },
      "report": {
        "provider": "taos-page",
        "sourceUrl": "https://www.skitaos.com/weather",
        "statusNotice": {
          "openPattern": "We are open for the Winter 27 season"
        },
        "feedUrl": "https://www.skitaos.com/lifts"
      },
      "cameras": {
        "provider": "link",
        "catalogUrl": "https://www.skitaos.com",
        "fallbackUrl": "https://www.skitaos.com"
      },
      "roads": {
        "provider": "link",
        "label": "NMRoads",
        "sourceLabel": "Open NMRoads",
        "sourceUrl": "https://www.nmroads.com/",
        "coverage": "Official statewide/province road reports. Resort access roads and parking may be maintained separately; choose the roads on your route."
      },
      "availability": {
        "snowReport": "official-link",
        "cameras": "official-site",
        "terrain": "official-map",
        "roadConditions": "official-link"
      },
      "seasonStatus": {
        "state": "preseason",
        "checkedAt": "2026-11-21T17:10:00Z",
        "validUntil": "2026-11-23T17:10:00Z",
        "sourceUrl": "https://www.ikonpass.com/en/opening-closing-dates/",
        "sourceLabel": "Ikon Pass",
        "sourceUpdatedDate": "2026-11-20",
        "openingKind": "tentative",
        "openingTba": false,
        "openingDate": "2026-11-26"
      }
    },
    "ikon-pa-blue-mountain-resort": {
      "name": "Blue Mountain Resort",
      "coordinates": [
        40.822,
        -75.513
      ],
      "weather": {
        "provider": "noaa",
        "coordinates": [
          40.822,
          -75.513
        ],
        "timeZone": "America/New_York",
        "coordinateNote": "Approximate resort base area; weather grid may represent a nearby elevation."
      },
      "report": {
        "provider": "official-status-page",
        "sourceUrl": "https://www.skibluemt.com/",
        "statusNotice": {
          "openingDate": "2026-12-04",
          "timeZone": "America/New_York",
          "confirmPattern": "SKIING & RIDING Anticipated opening day: 12/4/26",
          "estimated": true,
          "note": "Anticipated skiing/riding opening December4; official snow/lift statistics not connected."
        }
      },
      "cameras": {
        "provider": "html-embeds",
        "catalogUrl": "https://www.skibluemt.com/mountain-cams/",
        "fallbackUrl": "https://www.skibluemt.com/mountain-cams/"
      },
      "roads": {
        "provider": "link",
        "label": "511PA",
        "sourceLabel": "Open 511PA",
        "sourceUrl": "https://www.511pa.com/",
        "coverage": "Official statewide/province road reports. Resort access roads and parking may be maintained separately; choose the roads on your route."
      },
      "availability": {
        "snowReport": "official-link",
        "cameras": "discoverable",
        "terrain": "official-map",
        "roadConditions": "official-link"
      },
      "seasonStatus": {
        "state": "preseason",
        "checkedAt": "2026-11-21T16:00:00Z",
        "validUntil": "2026-11-23T16:00:00Z",
        "sourceUrl": "https://www.skibluemt.com",
        "openingDate": "2026-12-04"
      }
    },
    "ikon-pa-camelback-resort": {
      "name": "Camelback Resort",
      "coordinates": [
        41.052,
        -75.355
      ],
      "weather": {
        "provider": "noaa",
        "coordinates": [
          41.052,
          -75.355
        ],
        "timeZone": "America/New_York",
        "coordinateNote": "Approximate resort base area; weather grid may represent a nearby elevation."
      },
      "report": {
        "provider": "camelback-page",
        "sourceUrl": "https://www.camelbackresort.com/snow-report-conditions",
        "feedUrl": "https://conditions.camelbackresort.com/conditions/snow-report/"
      },
      "cameras": {
        "provider": "link",
        "catalogUrl": "https://www.camelbackresort.com",
        "fallbackUrl": "https://www.camelbackresort.com"
      },
      "roads": {
        "provider": "link",
        "label": "511PA",
        "sourceLabel": "Open 511PA",
        "sourceUrl": "https://www.511pa.com/",
        "coverage": "Official statewide/province road reports. Resort access roads and parking may be maintained separately; choose the roads on your route."
      },
      "availability": {
        "snowReport": "official-link",
        "cameras": "official-site",
        "terrain": "official-map",
        "roadConditions": "official-link"
      },
      "seasonStatus": {
        "state": "unknown",
        "checkedAt": "2026-11-21T17:10:00Z",
        "validUntil": "2026-11-23T17:10:00Z",
        "sourceUrl": "https://www.ikonpass.com/en/opening-closing-dates/",
        "sourceLabel": "Ikon Pass",
        "sourceUpdatedDate": "2026-11-20",
        "openingKind": "tentative",
        "openingTba": true
      }
    },
    "ikon-mi-boyne-mountain": {
      "name": "Boyne Mountain",
      "coordinates": [
        45.164,
        -84.931
      ],
      "weather": {
        "provider": "noaa",
        "coordinates": [
          45.164,
          -84.931
        ],
        "timeZone": "America/New_York",
        "coordinateNote": "Approximate resort base area; weather grid may represent a nearby elevation."
      },
      "report": {
        "provider": "boyne-print",
        "sourceUrl": "https://www.boynemountain.com/conditions",
        "feedUrl": "https://printedreports.boyneresorts.com/bm",
        "timeZone": "America/New_York",
        "statusNotice": {
          "sourceUrl": "https://globalconditionsfeed.azurewebsites.net/bm/printablereports",
          "timeZone": "America/New_York",
          "season": 2026,
          "preopeningPattern": "will not be opening for skiing and riding this weekend",
          "note": "No skiing December5–6; next opening update pending."
        }
      },
      "cameras": {
        "provider": "link",
        "catalogUrl": "https://www.boynemountain.com",
        "fallbackUrl": "https://www.boynemountain.com"
      },
      "roads": {
        "provider": "link",
        "label": "MDOT Mi Drive",
        "sourceLabel": "Open MDOT Mi Drive",
        "sourceUrl": "https://mdotjboss.state.mi.us/MiDrive/map",
        "coverage": "Official statewide/province road reports. Resort access roads and parking may be maintained separately; choose the roads on your route."
      },
      "availability": {
        "snowReport": "official-link",
        "cameras": "official-site",
        "terrain": "official-map",
        "roadConditions": "official-link"
      },
      "seasonStatus": {
        "state": "unknown",
        "checkedAt": "2026-11-21T17:10:00Z",
        "validUntil": "2026-11-23T17:10:00Z",
        "sourceUrl": "https://www.ikonpass.com/en/opening-closing-dates/",
        "sourceLabel": "Ikon Pass",
        "sourceUpdatedDate": "2026-11-20",
        "openingKind": "tentative",
        "openingTba": true
      }
    },
    "ikon-mi-the-highlands": {
      "name": "The Highlands",
      "coordinates": [
        45.471,
        -84.934
      ],
      "weather": {
        "provider": "noaa",
        "coordinates": [
          45.471,
          -84.934
        ],
        "timeZone": "America/New_York",
        "coordinateNote": "Approximate resort base area; weather grid may represent a nearby elevation."
      },
      "report": {
        "provider": "boyne-print",
        "sourceUrl": "https://www.highlandsharborsprings.com/conditions",
        "feedUrl": "https://printedreports.boyneresorts.com/th",
        "timeZone": "America/New_York",
        "statusNotice": {
          "sourceUrl": "https://www.highlandsharborsprings.com/weekly-happenings",
          "timeZone": "America/New_York",
          "openingDate": "2026-12-11",
          "confirmPattern": "slopes targeting a December 11 opening",
          "estimated": true,
          "note": "Slopes target December11; lodging December10 is separate. Conditions permitting."
        }
      },
      "cameras": {
        "provider": "link",
        "catalogUrl": "https://www.highlandsharborsprings.com",
        "fallbackUrl": "https://www.highlandsharborsprings.com"
      },
      "roads": {
        "provider": "link",
        "label": "MDOT Mi Drive",
        "sourceLabel": "Open MDOT Mi Drive",
        "sourceUrl": "https://mdotjboss.state.mi.us/MiDrive/map",
        "coverage": "Official statewide/province road reports. Resort access roads and parking may be maintained separately; choose the roads on your route."
      },
      "availability": {
        "snowReport": "official-link",
        "cameras": "official-site",
        "terrain": "official-map",
        "roadConditions": "official-link"
      },
      "seasonStatus": {
        "state": "preseason",
        "checkedAt": "2026-11-21T17:10:00Z",
        "validUntil": "2026-11-23T17:10:00Z",
        "sourceUrl": "https://www.ikonpass.com/en/opening-closing-dates/",
        "sourceLabel": "Ikon Pass",
        "sourceUpdatedDate": "2026-11-20",
        "openingKind": "tentative",
        "openingTba": false,
        "openingDate": "2026-12-11"
      }
    },
    "ikon-mi-snowriver-mountain-resort": {
      "name": "Snowriver Mountain Resort",
      "coordinates": [
        46.505,
        -90.1
      ],
      "weather": {
        "provider": "noaa",
        "coordinates": [
          46.505,
          -90.1
        ],
        "timeZone": "America/Chicago",
        "coordinateNote": "Approximate resort base area; weather grid may represent a nearby elevation."
      },
      "report": {
        "provider": "midwest-page",
        "sourceUrl": "https://www.snowriver.com/mountain-info/mountain-report"
      },
      "cameras": {
        "provider": "html-embeds",
        "catalogUrl": "https://www.snowriver.com/mountain-info/our-webcams",
        "fallbackUrl": "https://www.snowriver.com/mountain-info/our-webcams"
      },
      "roads": {
        "provider": "link",
        "label": "MDOT Mi Drive",
        "sourceLabel": "Open MDOT Mi Drive",
        "sourceUrl": "https://mdotjboss.state.mi.us/MiDrive/map",
        "coverage": "Official statewide/province road reports. Resort access roads and parking may be maintained separately; choose the roads on your route."
      },
      "availability": {
        "snowReport": "official-link",
        "cameras": "discoverable",
        "terrain": "official-map",
        "roadConditions": "official-link"
      },
      "seasonStatus": {
        "state": "preseason",
        "checkedAt": "2026-11-21T17:10:00Z",
        "validUntil": "2026-11-23T17:10:00Z",
        "sourceUrl": "https://www.ikonpass.com/en/opening-closing-dates/",
        "sourceLabel": "Ikon Pass",
        "sourceUpdatedDate": "2026-11-20",
        "openingKind": "tentative",
        "openingTba": false,
        "openingDate": "2026-12-05"
      }
    },
    "ikon-wi-granite-peak-resort": {
      "name": "Granite Peak Resort",
      "coordinates": [
        44.931,
        -89.683
      ],
      "weather": {
        "provider": "noaa",
        "coordinates": [
          44.931,
          -89.683
        ],
        "timeZone": "America/Chicago",
        "coordinateNote": "Approximate resort base area; weather grid may represent a nearby elevation."
      },
      "report": {
        "provider": "midwest-page",
        "sourceUrl": "https://www.skigranitepeak.com/mountain-info/mountain-report",
        "snowUrl": "https://www.skigranitepeak.com/mountain-info/snow-weather",
        "timeZone": "America/Chicago",
        "hoursUrl": "https://www.skigranitepeak.com/mountain-info/hours-of-operation",
        "hoursSchedule": {
          "season": 2026,
          "pattern": "2026/27 Winter Hours of Operation[\\s\\S]*?Nov 28-29.*?Dec 4-6[\\s\\S]*?10:00am-4:00pm",
          "label": "Early season Nov 28–29 & Dec 4–6 (tentative): 10 AM–4 PM. Regular hours start Dec 11 and vary by day; see official schedule."
        }
      },
      "cameras": {
        "provider": "html-embeds",
        "catalogUrl": "https://www.skigranitepeak.com/mountain-info/live-web-cams",
        "fallbackUrl": "https://www.skigranitepeak.com/mountain-info/live-web-cams"
      },
      "roads": {
        "provider": "link",
        "label": "511 Wisconsin",
        "sourceLabel": "Open 511 Wisconsin",
        "sourceUrl": "https://511wi.gov/",
        "coverage": "Official statewide/province road reports. Resort access roads and parking may be maintained separately; choose the roads on your route."
      },
      "availability": {
        "snowReport": "official-link",
        "cameras": "discoverable",
        "terrain": "official-map",
        "roadConditions": "official-link"
      },
      "seasonStatus": {
        "state": "preseason",
        "checkedAt": "2026-11-21T17:10:00Z",
        "validUntil": "2026-11-23T17:10:00Z",
        "sourceUrl": "https://www.ikonpass.com/en/opening-closing-dates/",
        "sourceLabel": "Ikon Pass",
        "sourceUpdatedDate": "2026-11-20",
        "openingKind": "tentative",
        "openingTba": false,
        "openingDate": "2026-11-28"
      }
    },
    "ikon-vt-killington": {
      "name": "Killington",
      "coordinates": [
        43.627,
        -72.797
      ],
      "weather": {
        "provider": "noaa",
        "coordinates": [
          43.627,
          -72.797
        ],
        "timeZone": "America/New_York",
        "coordinateNote": "Approximate resort base area; weather grid may represent a nearby elevation."
      },
      "report": {
        "provider": "killington-page",
        "sourceUrl": "https://killington.com/mountain-report"
      },
      "cameras": {
        "provider": "html-embeds",
        "catalogUrl": "https://killington.com/webcams",
        "fallbackUrl": "https://killington.com/webcams"
      },
      "roads": {
        "provider": "link",
        "label": "New England 511",
        "sourceLabel": "Open New England 511",
        "sourceUrl": "https://newengland511.org/",
        "coverage": "Official statewide/province road reports. Resort access roads and parking may be maintained separately; choose the roads on your route."
      },
      "availability": {
        "snowReport": "official-link",
        "cameras": "discoverable",
        "terrain": "official-map",
        "roadConditions": "official-link"
      },
      "seasonStatus": {
        "state": "open",
        "checkedAt": "2026-11-21T17:10:00Z",
        "validUntil": "2026-11-23T17:10:00Z",
        "sourceUrl": "https://www.ikonpass.com/en/opening-closing-dates/",
        "sourceLabel": "Ikon Pass",
        "sourceUpdatedDate": "2026-11-20",
        "openingKind": "tentative",
        "openingTba": false
      }
    },
    "ikon-vt-pico-mountain": {
      "name": "Pico Mountain",
      "coordinates": [
        43.663,
        -72.843
      ],
      "weather": {
        "provider": "noaa",
        "coordinates": [
          43.663,
          -72.843
        ],
        "timeZone": "America/New_York",
        "coordinateNote": "Approximate resort base area; weather grid may represent a nearby elevation."
      },
      "report": {
        "provider": "pico-page",
        "sourceUrl": "https://picomountain.com/mountain-report/",
        "statusNotice": {
          "sourceUrl": "https://picomountain.com/hours",
          "timeZone": "America/New_York",
          "openingDate": "2026-12-11",
          "confirmPattern": "2026/27 Operating Schedule Scheduled opening day: December 11, 2026",
          "estimated": true
        },
        "hoursUrl": "https://picomountain.com/hours",
        "hoursSchedule": {
          "season": 2026,
          "pattern": "2026/27 Operating Schedule Scheduled opening day: December 11, 2026",
          "label": "Planned from Dec11: Mon/Thu/Fri9 AM–4 PM; weekends/peak days8:30 AM–4 PM. Tue/Wed closed except listed holidays; check peak-date calendar."
        }
      },
      "cameras": {
        "provider": "html-embeds",
        "catalogUrl": "https://picomountain.com/webcams",
        "fallbackUrl": "https://picomountain.com/webcams"
      },
      "roads": {
        "provider": "link",
        "label": "New England 511",
        "sourceLabel": "Open New England 511",
        "sourceUrl": "https://newengland511.org/",
        "coverage": "Official statewide/province road reports. Resort access roads and parking may be maintained separately; choose the roads on your route."
      },
      "availability": {
        "snowReport": "official-link",
        "cameras": "discoverable",
        "terrain": "official-map",
        "roadConditions": "official-link"
      },
      "seasonStatus": {
        "state": "preseason",
        "checkedAt": "2026-11-21T17:10:00Z",
        "validUntil": "2026-11-23T17:10:00Z",
        "sourceUrl": "https://www.ikonpass.com/en/opening-closing-dates/",
        "sourceLabel": "Ikon Pass",
        "sourceUpdatedDate": "2026-11-20",
        "openingKind": "tentative",
        "openingTba": false,
        "openingDate": "2026-12-11"
      }
    },
    "ikon-vt-stratton": {
      "name": "Stratton",
      "coordinates": [
        43.114,
        -72.908
      ],
      "weather": {
        "provider": "noaa",
        "coordinates": [
          43.114,
          -72.908
        ],
        "timeZone": "America/New_York",
        "coordinateNote": "Approximate resort base area; weather grid may represent a nearby elevation."
      },
      "report": {
        "provider": "mtnpowder",
        "sourceUrl": "https://www.stratton.com",
        "feedName": "Stratton"
      },
      "cameras": {
        "provider": "link",
        "catalogUrl": "https://www.stratton.com",
        "fallbackUrl": "https://www.stratton.com"
      },
      "roads": {
        "provider": "link",
        "label": "New England 511",
        "sourceLabel": "Open New England 511",
        "sourceUrl": "https://newengland511.org/",
        "coverage": "Official statewide/province road reports. Resort access roads and parking may be maintained separately; choose the roads on your route."
      },
      "availability": {
        "snowReport": "connected",
        "cameras": "official-site",
        "terrain": "not-connected",
        "roadConditions": "official-link"
      },
      "seasonStatus": {
        "state": "unknown",
        "checkedAt": "2026-11-21T17:10:00Z",
        "validUntil": "2026-11-23T17:10:00Z",
        "sourceUrl": "https://www.ikonpass.com/en/opening-closing-dates/",
        "sourceLabel": "Ikon Pass",
        "sourceUpdatedDate": "2026-11-20",
        "openingKind": "tentative",
        "openingTba": true
      }
    },
    "ikon-vt-sugarbush-resort": {
      "name": "Sugarbush Resort",
      "coordinates": [
        44.135,
        -72.895
      ],
      "weather": {
        "provider": "noaa",
        "coordinates": [
          44.135,
          -72.895
        ],
        "timeZone": "America/New_York",
        "coordinateNote": "Approximate resort base area; weather grid may represent a nearby elevation."
      },
      "report": {
        "provider": "mtnpowder",
        "sourceUrl": "https://www.sugarbush.com",
        "feedName": "Sugarbush",
        "statusNotice": {
          "sourceUrl": "https://blog.sugarbush.com/mountain/state-of-the-mountain-11-27-26/",
          "timeZone": "America/New_York",
          "season": 2026,
          "preopeningPattern": "we continue to postpone our Opening Day",
          "note": "Official November27 update postpones opening; no replacement date announced."
        }
      },
      "cameras": {
        "provider": "html-embeds",
        "catalogUrl": "https://www.sugarbush.com/mountain/webcams",
        "fallbackUrl": "https://www.sugarbush.com/mountain/webcams"
      },
      "roads": {
        "provider": "link",
        "label": "New England 511",
        "sourceLabel": "Open New England 511",
        "sourceUrl": "https://newengland511.org/",
        "coverage": "Official statewide/province road reports. Resort access roads and parking may be maintained separately; choose the roads on your route."
      },
      "availability": {
        "snowReport": "connected",
        "cameras": "discoverable",
        "terrain": "official-map",
        "roadConditions": "official-link"
      },
      "seasonStatus": {
        "state": "unknown",
        "checkedAt": "2026-11-21T17:10:00Z",
        "validUntil": "2026-11-23T17:10:00Z",
        "sourceUrl": "https://www.ikonpass.com/en/opening-closing-dates/",
        "sourceLabel": "Ikon Pass",
        "sourceUpdatedDate": "2026-11-20",
        "openingKind": "tentative",
        "openingTba": true
      }
    },
    "ikon-nh-loon-mountain": {
      "name": "Loon Mountain",
      "coordinates": [
        44.036,
        -71.621
      ],
      "weather": {
        "provider": "noaa",
        "coordinates": [
          44.036,
          -71.621
        ],
        "timeZone": "America/New_York",
        "coordinateNote": "Approximate resort base area; weather grid may represent a nearby elevation."
      },
      "report": {
        "provider": "boyne-print",
        "sourceUrl": "https://www.loonmtn.com/conditions",
        "feedUrl": "https://printedreports.boyneresorts.com/lm",
        "timeZone": "America/New_York"
      },
      "cameras": {
        "provider": "link",
        "catalogUrl": "https://www.loonmtn.com",
        "fallbackUrl": "https://www.loonmtn.com"
      },
      "roads": {
        "provider": "link",
        "label": "New England 511",
        "sourceLabel": "Open New England 511",
        "sourceUrl": "https://newengland511.org/",
        "coverage": "Official statewide/province road reports. Resort access roads and parking may be maintained separately; choose the roads on your route."
      },
      "availability": {
        "snowReport": "official-link",
        "cameras": "official-site",
        "terrain": "official-map",
        "roadConditions": "official-link"
      },
      "seasonStatus": {
        "state": "unknown",
        "checkedAt": "2026-11-21T17:10:00Z",
        "validUntil": "2026-11-23T17:10:00Z",
        "sourceUrl": "https://www.ikonpass.com/en/opening-closing-dates/",
        "sourceLabel": "Ikon Pass",
        "sourceUpdatedDate": "2026-11-20",
        "openingKind": "tentative",
        "openingTba": true
      }
    },
    "ikon-mn-lutsen-mountains": {
      "name": "Lutsen Mountains",
      "coordinates": [
        47.664,
        -90.713
      ],
      "weather": {
        "provider": "noaa",
        "coordinates": [
          47.664,
          -90.713
        ],
        "timeZone": "America/Chicago",
        "coordinateNote": "Approximate resort base area; weather grid may represent a nearby elevation."
      },
      "report": {
        "provider": "midwest-page",
        "sourceUrl": "https://www.lutsen.com/mountain-info/mountain-report",
        "timeZone": "America/Chicago",
        "surfaceLiftName": "Flapjack Conveyor",
        "snowUrl": "https://www.lutsen.com/mountain-info/snow-weather",
        "ignoreZeroBase": true
      },
      "cameras": {
        "provider": "html-embeds",
        "catalogUrl": "https://www.lutsen.com/mountain-info/our-webcam",
        "fallbackUrl": "https://www.lutsen.com/mountain-info/our-webcam"
      },
      "roads": {
        "provider": "link",
        "label": "Minnesota 511",
        "sourceLabel": "Open Minnesota 511",
        "sourceUrl": "https://511mn.org/",
        "coverage": "Official statewide/province road reports. Resort access roads and parking may be maintained separately; choose the roads on your route."
      },
      "availability": {
        "snowReport": "official-link",
        "cameras": "discoverable",
        "terrain": "official-map",
        "roadConditions": "official-link"
      },
      "seasonStatus": {
        "state": "preseason",
        "checkedAt": "2026-11-21T17:10:00Z",
        "validUntil": "2026-11-23T17:10:00Z",
        "sourceUrl": "https://www.ikonpass.com/en/opening-closing-dates/",
        "sourceLabel": "Ikon Pass",
        "sourceUpdatedDate": "2026-11-20",
        "openingKind": "tentative",
        "openingTba": false,
        "openingDate": "2026-11-28"
      }
    },
    "ikon-wv-snowshoe": {
      "name": "Snowshoe",
      "coordinates": [
        38.411,
        -79.995
      ],
      "weather": {
        "provider": "noaa",
        "coordinates": [
          38.411,
          -79.995
        ],
        "timeZone": "America/New_York",
        "coordinateNote": "Approximate resort base area; weather grid may represent a nearby elevation."
      },
      "report": {
        "provider": "mtnpowder",
        "sourceUrl": "https://www.snowshoemtn.com",
        "feedName": "Snowshoe"
      },
      "cameras": {
        "provider": "link",
        "catalogUrl": "https://www.snowshoemtn.com",
        "fallbackUrl": "https://www.snowshoemtn.com"
      },
      "roads": {
        "provider": "link",
        "label": "West Virginia 511",
        "sourceLabel": "Open West Virginia 511",
        "sourceUrl": "https://wv511.org/",
        "coverage": "Official statewide/province road reports. Resort access roads and parking may be maintained separately; choose the roads on your route."
      },
      "availability": {
        "snowReport": "connected",
        "cameras": "official-site",
        "terrain": "not-connected",
        "roadConditions": "official-link"
      },
      "seasonStatus": {
        "state": "preseason",
        "openingDate": "2026-12-04",
        "openingKind": "tentative",
        "checkedAt": "2026-12-01T02:01:47.859936+00:00",
        "validUntil": "2026-12-04T05:00:00Z",
        "sourceUrl": "https://www.snowshoemtn.com/discover-snowshoe/~/link.aspx?_id=31C463DFD5A4441499774E761C1B8AC3&_z=z",
        "sourceLabel": "Official Nov30–Dec6 weekly update; web verified",
        "note": "Target December4, weather dependent. Celebration8:30–10 AM is not a full-day lift schedule."
      }
    },
    "ikon-me-sugarloaf": {
      "name": "Sugarloaf",
      "coordinates": [
        45.032,
        -70.313
      ],
      "weather": {
        "provider": "noaa",
        "coordinates": [
          45.032,
          -70.313
        ],
        "timeZone": "America/New_York",
        "coordinateNote": "Approximate resort base area; weather grid may represent a nearby elevation."
      },
      "report": {
        "provider": "boyne-print",
        "sourceUrl": "https://www.sugarloaf.com/conditions-and-cams",
        "feedUrl": "https://printedreports.boyneresorts.com/sl",
        "timeZone": "America/New_York"
      },
      "cameras": {
        "provider": "link",
        "catalogUrl": "https://www.sugarloaf.com",
        "fallbackUrl": "https://www.sugarloaf.com"
      },
      "roads": {
        "provider": "link",
        "label": "New England 511",
        "sourceLabel": "Open New England 511",
        "sourceUrl": "https://newengland511.org/",
        "coverage": "Official statewide/province road reports. Resort access roads and parking may be maintained separately; choose the roads on your route."
      },
      "availability": {
        "snowReport": "official-link",
        "cameras": "official-site",
        "terrain": "official-map",
        "roadConditions": "official-link"
      },
      "seasonStatus": {
        "state": "preseason",
        "checkedAt": "2026-11-21T17:10:00Z",
        "validUntil": "2026-11-23T17:10:00Z",
        "sourceUrl": "https://www.ikonpass.com/en/opening-closing-dates/",
        "sourceLabel": "Ikon Pass",
        "sourceUpdatedDate": "2026-11-20",
        "openingKind": "tentative",
        "openingTba": false,
        "openingDate": "2026-11-20"
      }
    },
    "ikon-me-sunday-river": {
      "name": "Sunday River",
      "coordinates": [
        44.473,
        -70.856
      ],
      "weather": {
        "provider": "noaa",
        "coordinates": [
          44.473,
          -70.856
        ],
        "timeZone": "America/New_York",
        "coordinateNote": "Approximate resort base area; weather grid may represent a nearby elevation."
      },
      "report": {
        "provider": "boyne-print",
        "sourceUrl": "https://www.sundayriver.com/mountain-report",
        "feedUrl": "https://printedreports.boyneresorts.com/sr",
        "timeZone": "America/New_York"
      },
      "cameras": {
        "provider": "link",
        "catalogUrl": "https://www.sundayriver.com",
        "fallbackUrl": "https://www.sundayriver.com"
      },
      "roads": {
        "provider": "link",
        "label": "New England 511",
        "sourceLabel": "Open New England 511",
        "sourceUrl": "https://newengland511.org/",
        "coverage": "Official statewide/province road reports. Resort access roads and parking may be maintained separately; choose the roads on your route."
      },
      "availability": {
        "snowReport": "official-link",
        "cameras": "official-site",
        "terrain": "official-map",
        "roadConditions": "official-link"
      },
      "seasonStatus": {
        "state": "unknown",
        "checkedAt": "2026-11-21T17:10:00Z",
        "validUntil": "2026-11-23T17:10:00Z",
        "sourceUrl": "https://www.ikonpass.com/en/opening-closing-dates/",
        "sourceLabel": "Ikon Pass",
        "sourceUpdatedDate": "2026-11-20",
        "openingKind": "tentative",
        "openingTba": true
      }
    },
    "ikon-on-blue-mountain": {
      "name": "Blue Mountain",
      "coordinates": [
        44.502,
        -80.316
      ],
      "weather": {
        "provider": "eccc",
        "coordinates": [
          44.502,
          -80.316
        ],
        "timeZone": "America/Toronto",
        "coordinateNote": "Approximate resort base area; weather grid may represent a nearby elevation.",
        "sourceUrl": "https://weather.gc.ca/"
      },
      "report": {
        "provider": "mtnpowder",
        "sourceUrl": "https://www.bluemountain.ca/mountain/mountain-report",
        "feedName": "Blue",
        "statusNotice": {
          "sourceUrl": "https://www.bluemountain.ca/~/link.aspx?_id=ECF1B28331F946AEA9DEAF56126405A9&_z=z",
          "timeZone": "America/Toronto",
          "openingDate": "2026-12-10",
          "confirmPattern": "Opening Day for the 2026/27 Season is Thursday, December 10",
          "estimated": true
        }
      },
      "cameras": {
        "provider": "html-embeds",
        "catalogUrl": "https://www.bluemountain.ca/mountain/webcams",
        "fallbackUrl": "https://www.bluemountain.ca/mountain/webcams"
      },
      "roads": {
        "provider": "link",
        "label": "Ontario 511",
        "sourceLabel": "Open Ontario 511",
        "sourceUrl": "https://511on.ca/",
        "coverage": "Official statewide/province road reports. Resort access roads and parking may be maintained separately; choose the roads on your route."
      },
      "availability": {
        "snowReport": "connected",
        "cameras": "discoverable",
        "terrain": "official-map",
        "roadConditions": "official-link"
      },
      "seasonStatus": {
        "state": "preseason",
        "checkedAt": "2026-11-21T17:10:00Z",
        "validUntil": "2026-11-23T17:10:00Z",
        "sourceUrl": "https://www.ikonpass.com/en/opening-closing-dates/",
        "sourceLabel": "Ikon Pass",
        "sourceUpdatedDate": "2026-11-20",
        "openingKind": "tentative",
        "openingTba": false,
        "openingDate": "2026-12-10"
      }
    },
    "ikon-bc-cypress-mountain": {
      "name": "Cypress Mountain",
      "coordinates": [
        49.396,
        -123.204
      ],
      "weather": {
        "provider": "eccc",
        "coordinates": [
          49.396,
          -123.204
        ],
        "timeZone": "America/Vancouver",
        "coordinateNote": "Approximate resort base area; weather grid may represent a nearby elevation.",
        "sourceUrl": "https://weather.gc.ca/"
      },
      "report": {
        "provider": "reportpal-json",
        "sourceUrl": "https://www.cypressmountain.com/mountain-report",
        "feedUrl": "https://www.cypressmountain.com/api/reportpal?resortName=cy&useReportPal=true",
        "feedName": "Cypress Mountain",
        "snowLocation": "Cypress Base"
      },
      "cameras": {
        "provider": "link",
        "catalogUrl": "https://www.cypressmountain.com",
        "fallbackUrl": "https://www.cypressmountain.com"
      },
      "roads": {
        "provider": "link",
        "label": "DriveBC",
        "sourceLabel": "Open DriveBC",
        "sourceUrl": "https://www.drivebc.ca/",
        "coverage": "Official statewide/province road reports. Resort access roads and parking may be maintained separately; choose the roads on your route."
      },
      "availability": {
        "snowReport": "official-link",
        "cameras": "official-site",
        "terrain": "official-map",
        "roadConditions": "official-link"
      },
      "seasonStatus": {
        "state": "unknown",
        "checkedAt": "2026-11-21T17:10:00Z",
        "validUntil": "2026-11-23T17:10:00Z",
        "sourceUrl": "https://www.ikonpass.com/en/opening-closing-dates/",
        "sourceLabel": "Ikon Pass",
        "sourceUpdatedDate": "2026-11-20",
        "openingKind": "tentative",
        "openingTba": true
      }
    },
    "ikon-bc-panorama": {
      "name": "Panorama",
      "coordinates": [
        50.46,
        -116.238
      ],
      "weather": {
        "provider": "eccc",
        "coordinates": [
          50.46,
          -116.238
        ],
        "timeZone": "America/Vancouver",
        "coordinateNote": "Approximate resort base area; weather grid may represent a nearby elevation.",
        "sourceUrl": "https://weather.gc.ca/"
      },
      "report": {
        "provider": "panorama-page",
        "sourceUrl": "https://www.panoramaresort.com/panorama-today/daily-snow-report"
      },
      "cameras": {
        "provider": "html-embeds",
        "catalogUrl": "https://www.panoramaresort.com/panorama-today/mountain-webcams/",
        "fallbackUrl": "https://www.panoramaresort.com/panorama-today/mountain-webcams/"
      },
      "roads": {
        "provider": "link",
        "label": "DriveBC",
        "sourceLabel": "Open DriveBC",
        "sourceUrl": "https://www.drivebc.ca/",
        "coverage": "Official statewide/province road reports. Resort access roads and parking may be maintained separately; choose the roads on your route."
      },
      "availability": {
        "snowReport": "official-link",
        "cameras": "discoverable",
        "terrain": "official-map",
        "roadConditions": "official-link"
      },
      "seasonStatus": {
        "state": "preseason",
        "checkedAt": "2026-11-21T17:10:00Z",
        "validUntil": "2026-11-23T17:10:00Z",
        "sourceUrl": "https://www.ikonpass.com/en/opening-closing-dates/",
        "sourceLabel": "Ikon Pass",
        "sourceUpdatedDate": "2026-11-20",
        "openingKind": "tentative",
        "openingTba": false,
        "openingDate": "2026-12-04"
      }
    },
    "ikon-bc-red-mountain": {
      "name": "RED Mountain",
      "coordinates": [
        49.103,
        -117.819
      ],
      "weather": {
        "provider": "eccc",
        "coordinates": [
          49.103,
          -117.819
        ],
        "timeZone": "America/Vancouver",
        "coordinateNote": "Approximate resort base area; weather grid may represent a nearby elevation.",
        "sourceUrl": "https://weather.gc.ca/"
      },
      "report": {
        "provider": "red-json",
        "sourceUrl": "https://www.redresort.com/report?snowreport",
        "feedUrl": "https://api.redresort.com/report/full",
        "excludeLiftNames": [
          "Mt. Kirkup Cat"
        ],
        "statusNotice": {
          "sourceUrl": "https://www.redresort.com/opening-day-2026/",
          "openingDate": "2026-12-12",
          "timeZone": "America/Vancouver",
          "confirmPattern": "Opening Day is tentatively scheduled for December 12, 2026",
          "estimated": true,
          "note": "Resort target December12; snow conditions and operational readiness permitting."
        },
        "hoursUrl": "https://www.redresort.com/hours/",
        "hoursSchedule": {
          "season": 2026,
          "pattern": "Opening Day.{0,40}Dec. 12, 2026.{0,800}Monday—Sunday: 9:30am.{0,8}3:30pm",
          "label": "Planned from Dec 12: most lifts 9:30 AM–3:30 PM; Paradise 10:00 AM–3:30 PM. Night skiing is separate; opening and lift availability conditional."
        }
      },
      "cameras": {
        "provider": "link",
        "catalogUrl": "https://www.redresort.com",
        "fallbackUrl": "https://www.redresort.com"
      },
      "roads": {
        "provider": "link",
        "label": "DriveBC",
        "sourceLabel": "Open DriveBC",
        "sourceUrl": "https://www.drivebc.ca/",
        "coverage": "Official statewide/province road reports. Resort access roads and parking may be maintained separately; choose the roads on your route."
      },
      "availability": {
        "snowReport": "official-link",
        "cameras": "official-site",
        "terrain": "official-map",
        "roadConditions": "official-link"
      },
      "seasonStatus": {
        "state": "preseason",
        "checkedAt": "2026-11-21T17:10:00Z",
        "validUntil": "2026-11-23T17:10:00Z",
        "sourceUrl": "https://www.ikonpass.com/en/opening-closing-dates/",
        "sourceLabel": "Ikon Pass",
        "sourceUpdatedDate": "2026-11-20",
        "openingKind": "tentative",
        "openingTba": false,
        "openingDate": "2026-12-12"
      }
    },
    "ikon-bc-revelstoke-mountain-resort": {
      "name": "Revelstoke Mountain Resort",
      "coordinates": [
        50.958,
        -118.163
      ],
      "weather": {
        "provider": "eccc",
        "coordinates": [
          50.958,
          -118.163
        ],
        "timeZone": "America/Vancouver",
        "coordinateNote": "Approximate resort base area; weather grid may represent a nearby elevation.",
        "sourceUrl": "https://weather.gc.ca/"
      },
      "report": {
        "provider": "official-status-page",
        "sourceUrl": "https://www.revelstokemountainresort.com/mountain/conditions/snow-report/",
        "statusNotice": {
          "openingDate": "2026-12-05",
          "confirmPattern": "Opening Day is set for Saturday, December 5",
          "timeZone": "America/Vancouver",
          "note": "Resort-announced opening December 5; conditions permitting."
        }
      },
      "cameras": {
        "provider": "html-embeds",
        "catalogUrl": "https://www.revelstokemountainresort.com/mountain/conditions/webcams/",
        "fallbackUrl": "https://www.revelstokemountainresort.com/mountain/conditions/webcams/"
      },
      "roads": {
        "provider": "link",
        "label": "DriveBC",
        "sourceLabel": "Open DriveBC",
        "sourceUrl": "https://www.drivebc.ca/",
        "coverage": "Official statewide/province road reports. Resort access roads and parking may be maintained separately; choose the roads on your route."
      },
      "availability": {
        "snowReport": "official-link",
        "cameras": "discoverable",
        "terrain": "official-map",
        "roadConditions": "official-link"
      },
      "seasonStatus": {
        "state": "preseason",
        "checkedAt": "2026-11-21T17:10:00Z",
        "validUntil": "2026-11-23T17:10:00Z",
        "sourceUrl": "https://www.ikonpass.com/en/opening-closing-dates/",
        "sourceLabel": "Ikon Pass",
        "sourceUpdatedDate": "2026-11-20",
        "openingKind": "tentative",
        "openingTba": false,
        "openingDate": "2026-12-05"
      }
    },
    "ikon-bc-silverstar-mountain": {
      "name": "SilverStar Mountain",
      "coordinates": [
        50.36,
        -119.058
      ],
      "weather": {
        "provider": "eccc",
        "coordinates": [
          50.36,
          -119.058
        ],
        "timeZone": "America/Vancouver",
        "coordinateNote": "Approximate resort base area; weather grid may represent a nearby elevation.",
        "sourceUrl": "https://weather.gc.ca/"
      },
      "report": {
        "provider": "silverstar-json",
        "sourceUrl": "https://www.skisilverstar.com/the-mountain/weather-conditions/snow-report-forecast/",
        "feedUrl": "https://api.skisilverstar.com/api/v1/dor/drupal/snow-reports?sort=date&direction=desc",
        "liftsUrl": "https://api.skisilverstar.com/api/v1/dor/lift-trail-report?alphabetical=true"
      },
      "cameras": {
        "provider": "html-embeds",
        "catalogUrl": "https://www.skisilverstar.com/the-mountain/webcams/",
        "fallbackUrl": "https://www.skisilverstar.com/the-mountain/webcams/"
      },
      "roads": {
        "provider": "link",
        "label": "DriveBC",
        "sourceLabel": "Open DriveBC",
        "sourceUrl": "https://www.drivebc.ca/",
        "coverage": "Official statewide/province road reports. Resort access roads and parking may be maintained separately; choose the roads on your route."
      },
      "availability": {
        "snowReport": "official-link",
        "cameras": "discoverable",
        "terrain": "not-connected",
        "roadConditions": "official-link"
      },
      "seasonStatus": {
        "state": "preseason",
        "checkedAt": "2026-11-21T17:10:00Z",
        "validUntil": "2026-11-23T17:10:00Z",
        "sourceUrl": "https://www.ikonpass.com/en/opening-closing-dates/",
        "sourceLabel": "Ikon Pass",
        "sourceUpdatedDate": "2026-11-20",
        "openingKind": "tentative",
        "openingTba": false,
        "openingDate": "2026-11-27"
      }
    },
    "ikon-bc-sun-peaks-resort": {
      "name": "Sun Peaks Resort",
      "coordinates": [
        50.884,
        -119.887
      ],
      "weather": {
        "provider": "eccc",
        "coordinates": [
          50.884,
          -119.887
        ],
        "timeZone": "America/Vancouver",
        "coordinateNote": "Approximate resort base area; weather grid may represent a nearby elevation.",
        "sourceUrl": "https://weather.gc.ca/"
      },
      "report": {
        "provider": "sunpeaks-page",
        "sourceUrl": "https://www.sunpeaksresort.com/ski-ride/weather-conditions-cams/weather-snow-report",
        "reportYear": 2026,
        "liftsUrl": "https://www.sunpeaksresort.com/ski-ride/weather-conditions-cams/lifts-trail-status",
        "reviewedHours": {
          "season": 2026,
          "checkedAt": "2026-12-01T04:43:04.252078+00:00",
          "validUntil": "2026-12-08T04:43:04.252087+00:00",
          "sourceUrl": "https://www.sunpeaksresort.com/ski-ride/the-mountain/winter-hours-of-operation",
          "label": "Published ski schedule · Lift-specific: Sunburst 9:30 AM–4 PM; Sundance 9 AM–4:15 PM; West Bowl 10 AM–3:45 PM"
        }
      },
      "cameras": {
        "provider": "html-embeds",
        "catalogUrl": "https://www.sunpeaksresort.com/ski-ride/weather-conditions-cams/webcams",
        "fallbackUrl": "https://www.sunpeaksresort.com/ski-ride/weather-conditions-cams/webcams"
      },
      "roads": {
        "provider": "link",
        "label": "DriveBC",
        "sourceLabel": "Open DriveBC",
        "sourceUrl": "https://www.drivebc.ca/",
        "coverage": "Official statewide/province road reports. Resort access roads and parking may be maintained separately; choose the roads on your route."
      },
      "availability": {
        "snowReport": "official-link",
        "cameras": "discoverable",
        "terrain": "official-map",
        "roadConditions": "official-link"
      },
      "seasonStatus": {
        "state": "preseason",
        "checkedAt": "2026-11-21T16:00:00Z",
        "validUntil": "2026-11-23T16:00:00Z",
        "sourceUrl": "https://www.sunpeaksresort.com/ski-ride/weather-conditions-cams/weather-snow-report",
        "openingDate": "2026-11-26"
      }
    },
    "ikon-qc-le-massif-de-charlevoix": {
      "name": "Le Massif de Charlevoix",
      "coordinates": [
        47.277,
        -70.567
      ],
      "weather": {
        "provider": "eccc",
        "coordinates": [
          47.277,
          -70.567
        ],
        "timeZone": "America/Toronto",
        "coordinateNote": "Approximate resort base area; weather grid may represent a nearby elevation.",
        "sourceUrl": "https://weather.gc.ca/"
      },
      "report": {
        "provider": "massif-page",
        "sourceUrl": "https://www.lemassif.com/fr/montagne/hiver/remontees-pistes-et-damage",
        "statusNotice": {
          "sourceUrl": "https://www.lemassif.com/en/activities-events/events-calendar/launch-of-the-2026-27-winter-season",
          "openingDate": "2026-12-05",
          "timeZone": "America/Toronto",
          "confirmPattern": "Launch of the 2026-27 Winter Season.{0,80}December 5, 2026",
          "estimated": true,
          "note": "Resort-announced season launch December5; conditions permitting."
        },
        "hoursUrl": "https://www.lemassif.com/en/the-mountain/winter/hours-of-operation",
        "hoursSchedule": {
          "season": 2026,
          "pattern": "Season schedule 2026-27.{0,80}December 5, 2026 to January 7, 2027.{0,20}8:30 a.m. to 3:15 p.m.",
          "label": "Planned: Dec 5–Jan 7, 8:30 AM–3:15 PM; Jan 8–28, 8:30 AM–3:30 PM; Jan 29–Apr 11, 8:30 AM–4:00 PM. Check individual gondola/service exceptions."
        }
      },
      "cameras": {
        "provider": "html-embeds",
        "catalogUrl": "https://www.lemassif.com/fr/montagne/hiver/neige-meteo-et-webcams",
        "fallbackUrl": "https://www.lemassif.com/fr/montagne/hiver/neige-meteo-et-webcams"
      },
      "roads": {
        "provider": "link",
        "label": "Québec 511",
        "sourceLabel": "Open Québec 511",
        "sourceUrl": "https://www.quebec511.info/",
        "coverage": "Official statewide/province road reports. Resort access roads and parking may be maintained separately; choose the roads on your route."
      },
      "availability": {
        "snowReport": "official-link",
        "cameras": "discoverable",
        "terrain": "official-map",
        "roadConditions": "official-link"
      },
      "seasonStatus": {
        "state": "preseason",
        "checkedAt": "2026-11-21T17:10:00Z",
        "validUntil": "2026-11-23T17:10:00Z",
        "sourceUrl": "https://www.ikonpass.com/en/opening-closing-dates/",
        "sourceLabel": "Ikon Pass",
        "sourceUpdatedDate": "2026-11-20",
        "openingKind": "tentative",
        "openingTba": false,
        "openingDate": "2026-12-05"
      }
    },
    "ikon-qc-tremblant": {
      "name": "Tremblant",
      "coordinates": [
        46.212,
        -74.587
      ],
      "weather": {
        "provider": "eccc",
        "coordinates": [
          46.212,
          -74.587
        ],
        "timeZone": "America/Toronto",
        "coordinateNote": "Approximate resort base area; weather grid may represent a nearby elevation.",
        "sourceUrl": "https://weather.gc.ca/"
      },
      "report": {
        "provider": "mtnpowder",
        "sourceUrl": "https://www.tremblant.ca",
        "feedName": "Tremblant"
      },
      "cameras": {
        "provider": "link",
        "catalogUrl": "https://www.tremblant.ca",
        "fallbackUrl": "https://www.tremblant.ca"
      },
      "roads": {
        "provider": "link",
        "label": "Québec 511",
        "sourceLabel": "Open Québec 511",
        "sourceUrl": "https://www.quebec511.info/",
        "coverage": "Official statewide/province road reports. Resort access roads and parking may be maintained separately; choose the roads on your route."
      },
      "availability": {
        "snowReport": "connected",
        "cameras": "official-site",
        "terrain": "official-map",
        "roadConditions": "official-link"
      },
      "seasonStatus": {
        "state": "preseason",
        "checkedAt": "2026-11-21T17:10:00Z",
        "validUntil": "2026-11-23T17:10:00Z",
        "sourceUrl": "https://www.ikonpass.com/en/opening-closing-dates/",
        "sourceLabel": "Ikon Pass",
        "sourceUpdatedDate": "2026-11-20",
        "openingKind": "tentative",
        "openingTba": false,
        "openingDate": "2026-11-26"
      }
    },
    "ikon-ab-banff-sunshine": {
      "name": "Banff Sunshine",
      "coordinates": [
        51.079,
        -115.783
      ],
      "weather": {
        "provider": "eccc",
        "coordinates": [
          51.079,
          -115.783
        ],
        "timeZone": "America/Edmonton",
        "coordinateNote": "Approximate resort base area; weather grid may represent a nearby elevation.",
        "sourceUrl": "https://weather.gc.ca/"
      },
      "report": {
        "provider": "skibig3-xml",
        "sourceUrl": "https://www.skibanff.com/the-mountain/mountain-report/current-conditions",
        "feedUrl": "https://xml.skibanff.com/",
        "feedName": "Banff Sunshine",
        "hoursUrl": "https://www.skibanff.com/the-mountain/mountain-report/hours-of-operation",
        "hoursSchedule": {
          "season": 2026,
          "pattern": "2026/27 season.{0,500}Chair and Conveyor Lifts",
          "label": "Chair/conveyor lifts9:30 AM–4:30 PM daily; Jackrabbit until5 PM. Access gondola8:30 AM–6 PM Sat–Thu, until10:30 PM Friday."
        }
      },
      "cameras": {
        "provider": "html-embeds",
        "catalogUrl": "https://www.skibanff.com/webcams",
        "fallbackUrl": "https://www.skibanff.com/webcams"
      },
      "roads": {
        "provider": "link",
        "label": "511 Alberta",
        "sourceLabel": "Open 511 Alberta",
        "sourceUrl": "https://511.alberta.ca/",
        "coverage": "Official statewide/province road reports. Resort access roads and parking may be maintained separately; choose the roads on your route."
      },
      "availability": {
        "snowReport": "official-link",
        "cameras": "discoverable",
        "terrain": "official-map",
        "roadConditions": "official-link"
      },
      "seasonStatus": {
        "state": "open",
        "checkedAt": "2026-11-21T17:10:00Z",
        "validUntil": "2026-11-23T17:10:00Z",
        "sourceUrl": "https://www.ikonpass.com/en/opening-closing-dates/",
        "sourceLabel": "Ikon Pass",
        "sourceUpdatedDate": "2026-11-20",
        "openingKind": "tentative",
        "openingTba": false
      }
    },
    "ikon-ab-lake-louise-ski-resort": {
      "name": "Lake Louise Ski Resort",
      "coordinates": [
        51.441,
        -116.161
      ],
      "weather": {
        "provider": "eccc",
        "coordinates": [
          51.441,
          -116.161
        ],
        "timeZone": "America/Edmonton",
        "coordinateNote": "Approximate resort base area; weather grid may represent a nearby elevation.",
        "sourceUrl": "https://weather.gc.ca/"
      },
      "report": {
        "provider": "louise-page",
        "sourceUrl": "https://www.skilouise.com/snow-conditions/"
      },
      "cameras": {
        "provider": "html-embeds",
        "catalogUrl": "https://www.skilouise.com/mountain-cam/",
        "fallbackUrl": "https://www.skilouise.com/mountain-cam/"
      },
      "roads": {
        "provider": "link",
        "label": "511 Alberta",
        "sourceLabel": "Open 511 Alberta",
        "sourceUrl": "https://511.alberta.ca/",
        "coverage": "Official statewide/province road reports. Resort access roads and parking may be maintained separately; choose the roads on your route."
      },
      "availability": {
        "snowReport": "official-link",
        "cameras": "discoverable",
        "terrain": "official-map",
        "roadConditions": "official-link"
      },
      "seasonStatus": {
        "state": "open",
        "checkedAt": "2026-11-21T17:10:00Z",
        "validUntil": "2026-11-23T17:10:00Z",
        "sourceUrl": "https://www.ikonpass.com/en/opening-closing-dates/",
        "sourceLabel": "Ikon Pass",
        "sourceUpdatedDate": "2026-11-20",
        "openingKind": "tentative",
        "openingTba": false
      }
    },
    "ikon-ab-mt-norquay": {
      "name": "Mt. Norquay",
      "coordinates": [
        51.203,
        -115.598
      ],
      "weather": {
        "provider": "eccc",
        "coordinates": [
          51.203,
          -115.598
        ],
        "timeZone": "America/Edmonton",
        "coordinateNote": "Approximate resort base area; weather grid may represent a nearby elevation.",
        "sourceUrl": "https://weather.gc.ca/"
      },
      "report": {
        "provider": "norquay-page",
        "sourceUrl": "https://banffnorquay.com/conditions/",
        "hoursUrl": "https://banffnorquay.com/hours-of-operation/",
        "hoursSchedule": {
          "season": 2026,
          "pattern": "Winter Daytime Until April 18.{0,20}2027 Lifts Opens Closes Cascade 9:30 4:30 Spirit 9:30 4:30",
          "label": "9:30 AM–4:30 PM · daytime chairlifts and Sundance Carpet; Rundle Carpet 10:30 AM–4:30 PM when operating. Night skiing is a separate schedule."
        }
      },
      "cameras": {
        "provider": "html-embeds",
        "catalogUrl": "https://banffnorquay.com/webcam/",
        "fallbackUrl": "https://banffnorquay.com/webcam/"
      },
      "roads": {
        "provider": "link",
        "label": "511 Alberta",
        "sourceLabel": "Open 511 Alberta",
        "sourceUrl": "https://511.alberta.ca/",
        "coverage": "Official statewide/province road reports. Resort access roads and parking may be maintained separately; choose the roads on your route."
      },
      "availability": {
        "snowReport": "official-link",
        "cameras": "discoverable",
        "terrain": "official-map",
        "roadConditions": "official-link"
      },
      "seasonStatus": {
        "state": "open",
        "checkedAt": "2026-11-21T17:10:00Z",
        "validUntil": "2026-11-23T17:10:00Z",
        "sourceUrl": "https://www.ikonpass.com/en/opening-closing-dates/",
        "sourceLabel": "Ikon Pass",
        "sourceUpdatedDate": "2026-11-20",
        "openingKind": "tentative",
        "openingTba": false
      }
    },
    "epic-co-vail": {
      "name": "Vail",
      "coordinates": [
        39.64,
        -106.374
      ],
      "weather": {
        "provider": "noaa",
        "coordinates": [
          39.64,
          -106.374
        ],
        "timeZone": "America/Denver",
        "coordinateNote": "Approximate resort base area; weather grid may represent a nearby elevation."
      },
      "report": {
        "provider": "vail-page",
        "sourceUrl": "https://www.vail.com/the-mountain/mountain-conditions/snow-and-weather-report.aspx",
        "liftsUrl": "https://www.vail.com/the-mountain/mountain-conditions/terrain-and-lift-status.aspx",
        "reviewedHours": {
          "season": 2026,
          "checkedAt": "2026-12-01T04:43:04.252078+00:00",
          "validUntil": "2026-12-08T04:43:04.252087+00:00",
          "sourceUrl": "https://www.vail.com/explore-the-resort/about-the-resort/hours-of-operation.aspx",
          "label": "Published ski schedule · 9 AM–3:30 PM daily"
        }
      },
      "cameras": {
        "provider": "html-embeds",
        "catalogUrl": "https://www.vail.com/the-mountain/mountain-conditions/mountain-cams.aspx",
        "fallbackUrl": "https://www.vail.com/the-mountain/mountain-conditions/mountain-cams.aspx"
      },
      "roads": {
        "provider": "cotrip",
        "label": "CDOT COtrip",
        "sourceLabel": "Open CDOT COtrip",
        "sourceUrl": "https://www.cotrip.org/",
        "coverage": "CDOT highway segments within approximately 35 km of this resort. This is not a full driving-route assessment; private access roads and parking may be maintained separately.",
        "coordinates": [
          39.64,
          -106.374
        ]
      },
      "availability": {
        "snowReport": "connected",
        "cameras": "discoverable",
        "terrain": "local-map",
        "roadConditions": "official-link"
      },
      "seasonStatus": {
        "state": "unknown",
        "checkedAt": "2026-11-21T17:10:00Z",
        "validUntil": "2026-11-23T17:10:00Z",
        "sourceUrl": "https://www.onthesnow.com/epic-pass/projected-openings",
        "sourceLabel": "OnTheSnow · projected",
        "sourceUpdatedDate": null,
        "openingKind": "projected",
        "openingTba": false,
        "openingDate": "2026-11-13"
      }
    },
    "epic-co-beaver-creek": {
      "name": "Beaver Creek",
      "coordinates": [
        39.604,
        -106.516
      ],
      "weather": {
        "provider": "noaa",
        "coordinates": [
          39.604,
          -106.516
        ],
        "timeZone": "America/Denver",
        "coordinateNote": "Approximate resort base area; weather grid may represent a nearby elevation."
      },
      "report": {
        "provider": "vail-page",
        "sourceUrl": "https://www.beavercreek.com/the-mountain/mountain-conditions/snow-and-weather-report.aspx",
        "liftsUrl": "https://www.beavercreek.com/the-mountain/mountain-conditions/terrain-and-lift-status.aspx",
        "reviewedHours": {
          "season": 2026,
          "checkedAt": "2026-12-01T04:43:04.252078+00:00",
          "validUntil": "2026-12-08T04:43:04.252087+00:00",
          "sourceUrl": "https://www.beavercreek.com/explore-the-resort/about-the-resort/hours-of-operation.aspx",
          "label": "Published ski schedule · 9 AM–4 PM daily"
        }
      },
      "cameras": {
        "provider": "html-embeds",
        "catalogUrl": "https://www.beavercreek.com/the-mountain/mountain-conditions/mountain-cams.aspx",
        "fallbackUrl": "https://www.beavercreek.com/the-mountain/mountain-conditions/mountain-cams.aspx"
      },
      "roads": {
        "provider": "cotrip",
        "label": "CDOT COtrip",
        "sourceLabel": "Open CDOT COtrip",
        "sourceUrl": "https://www.cotrip.org/",
        "coverage": "CDOT highway segments within approximately 35 km of this resort. This is not a full driving-route assessment; private access roads and parking may be maintained separately.",
        "coordinates": [
          39.604,
          -106.516
        ]
      },
      "availability": {
        "snowReport": "connected",
        "cameras": "discoverable",
        "terrain": "local-map",
        "roadConditions": "official-link"
      },
      "seasonStatus": {
        "state": "unknown",
        "checkedAt": "2026-11-21T17:10:00Z",
        "validUntil": "2026-11-23T17:10:00Z",
        "sourceUrl": "https://www.onthesnow.com/epic-pass/projected-openings",
        "sourceLabel": "OnTheSnow · projected",
        "sourceUpdatedDate": null,
        "openingKind": "projected",
        "openingTba": false,
        "openingDate": "2026-11-25"
      }
    },
    "epic-co-breckenridge": {
      "name": "Breckenridge",
      "coordinates": [
        39.48,
        -106.067
      ],
      "weather": {
        "provider": "noaa",
        "coordinates": [
          39.48,
          -106.067
        ],
        "timeZone": "America/Denver",
        "coordinateNote": "Approximate resort base area; weather grid may represent a nearby elevation."
      },
      "report": {
        "provider": "vail-page",
        "sourceUrl": "https://www.breckenridge.com/the-mountain/mountain-conditions/snow-and-weather-report.aspx",
        "liftsUrl": "https://www.breckenridge.com/the-mountain/mountain-conditions/terrain-and-lift-status.aspx",
        "reviewedHours": {
          "season": 2026,
          "checkedAt": "2026-12-01T04:43:04.252078+00:00",
          "validUntil": "2026-12-08T04:43:04.252087+00:00",
          "sourceUrl": "https://www.breckenridge.com/explore-the-resort/about-the-resort/hours-of-operation.aspx",
          "label": "Published ski schedule · 9 AM–4 PM chairlifts; high alpine times vary"
        }
      },
      "cameras": {
        "provider": "html-embeds",
        "catalogUrl": "https://www.breckenridge.com/the-mountain/mountain-conditions/mountain-cams.aspx",
        "fallbackUrl": "https://www.breckenridge.com/the-mountain/mountain-conditions/mountain-cams.aspx"
      },
      "roads": {
        "provider": "cotrip",
        "label": "CDOT COtrip",
        "sourceLabel": "Open CDOT COtrip",
        "sourceUrl": "https://www.cotrip.org/",
        "coverage": "CDOT highway segments within approximately 35 km of this resort. This is not a full driving-route assessment; private access roads and parking may be maintained separately.",
        "coordinates": [
          39.48,
          -106.067
        ]
      },
      "availability": {
        "snowReport": "connected",
        "cameras": "discoverable",
        "terrain": "local-map",
        "roadConditions": "official-link"
      },
      "seasonStatus": {
        "state": "unknown",
        "checkedAt": "2026-11-21T17:10:00Z",
        "validUntil": "2026-11-23T17:10:00Z",
        "sourceUrl": "https://www.onthesnow.com/epic-pass/projected-openings",
        "sourceLabel": "OnTheSnow · projected",
        "sourceUpdatedDate": null,
        "openingKind": "projected",
        "openingTba": false,
        "openingDate": "2026-11-11"
      }
    },
    "epic-co-keystone": {
      "name": "Keystone",
      "coordinates": [
        39.607,
        -105.943
      ],
      "weather": {
        "provider": "noaa",
        "coordinates": [
          39.607,
          -105.943
        ],
        "timeZone": "America/Denver",
        "coordinateNote": "Approximate resort base area; weather grid may represent a nearby elevation."
      },
      "report": {
        "provider": "vail-page",
        "sourceUrl": "https://www.keystoneresort.com/the-mountain/mountain-conditions/snow-and-weather-report.aspx",
        "liftsUrl": "https://www.keystoneresort.com/the-mountain/mountain-conditions/terrain-and-lift-status.aspx",
        "hoursUrl": "https://www.keystoneresort.com/explore-the-resort/about-the-resort/hours-of-operation.aspx",
        "hoursSchedule": {
          "season": 2026,
          "pattern": "Winter 2026-27.{0,800}River Run Gondola: 9:00 am - 4:00 pm",
          "label": "River Run Gondola, Summit Express, Peru Express and Montezuma9 AM–4 PM; other lifts vary with conditions and patrol work."
        }
      },
      "cameras": {
        "provider": "html-embeds",
        "catalogUrl": "https://www.keystoneresort.com/the-mountain/mountain-conditions/mountain-cams.aspx",
        "fallbackUrl": "https://www.keystoneresort.com/the-mountain/mountain-conditions/mountain-cams.aspx"
      },
      "roads": {
        "provider": "cotrip",
        "label": "CDOT COtrip",
        "sourceLabel": "Open CDOT COtrip",
        "sourceUrl": "https://www.cotrip.org/",
        "coverage": "CDOT highway segments within approximately 35 km of this resort. This is not a full driving-route assessment; private access roads and parking may be maintained separately.",
        "coordinates": [
          39.607,
          -105.943
        ]
      },
      "availability": {
        "snowReport": "connected",
        "cameras": "discoverable",
        "terrain": "local-map",
        "roadConditions": "official-link"
      },
      "seasonStatus": {
        "state": "unknown",
        "checkedAt": "2026-11-21T17:10:00Z",
        "validUntil": "2026-11-23T17:10:00Z",
        "sourceUrl": "https://www.onthesnow.com/epic-pass/projected-openings",
        "sourceLabel": "OnTheSnow · projected",
        "sourceUpdatedDate": null,
        "openingKind": "projected",
        "openingTba": false,
        "openingDate": "2026-10-30"
      }
    },
    "epic-co-crested-butte": {
      "name": "Crested Butte",
      "coordinates": [
        38.899,
        -106.965
      ],
      "weather": {
        "provider": "noaa",
        "coordinates": [
          38.899,
          -106.965
        ],
        "timeZone": "America/Denver",
        "coordinateNote": "Approximate resort base area; weather grid may represent a nearby elevation."
      },
      "report": {
        "provider": "vail-page",
        "sourceUrl": "https://www.skicb.com/the-mountain/mountain-conditions/weather-report",
        "liftsUrl": "https://www.skicb.com/the-mountain/mountain-conditions/lift-and-terrain-status.aspx",
        "reviewedHours": {
          "season": 2026,
          "checkedAt": "2026-12-01T04:43:04.252078+00:00",
          "validUntil": "2026-12-08T04:43:04.252087+00:00",
          "sourceUrl": "https://www.skicb.com/explore-the-resort/about-the-resort/hours-of-operation.aspx",
          "label": "Published ski schedule · 9 AM–4 PM daily"
        }
      },
      "cameras": {
        "provider": "html-embeds",
        "catalogUrl": "https://www.skicb.com/the-mountain/mountain-conditions/mountain-cams.aspx",
        "fallbackUrl": "https://www.skicb.com/the-mountain/mountain-conditions/mountain-cams.aspx"
      },
      "roads": {
        "provider": "cotrip",
        "label": "CDOT COtrip",
        "sourceLabel": "Open CDOT COtrip",
        "sourceUrl": "https://www.cotrip.org/",
        "coverage": "CDOT highway segments within approximately 35 km of this resort. This is not a full driving-route assessment; private access roads and parking may be maintained separately.",
        "coordinates": [
          38.899,
          -106.965
        ]
      },
      "availability": {
        "snowReport": "connected",
        "cameras": "discoverable",
        "terrain": "local-map",
        "roadConditions": "official-link"
      },
      "seasonStatus": {
        "state": "preseason",
        "checkedAt": "2026-11-21T16:00:00Z",
        "validUntil": "2026-11-23T16:00:00Z",
        "sourceUrl": "https://www.skicb.com",
        "openingDate": "2026-11-25"
      }
    },
    "epic-co-telluride": {
      "name": "Telluride",
      "coordinates": [
        37.938,
        -107.847
      ],
      "weather": {
        "provider": "noaa",
        "coordinates": [
          37.938,
          -107.847
        ],
        "timeZone": "America/Denver",
        "coordinateNote": "Approximate resort base area; weather grid may represent a nearby elevation."
      },
      "report": {
        "provider": "wordpress-snow-page",
        "sourceUrl": "https://tellurideskiresort.com/snow-report/",
        "statusNotice": {
          "openingDate": "2026-12-05",
          "confirmPattern": "Winter 2026[–-]27 target opening December 5\\s*(?:th)?\\s*,?\\s*2026",
          "timeZone": "America/Denver",
          "note": "Resort target opening December 5; conditions permitting. Town gondola is separate from ski operations."
        }
      },
      "cameras": {
        "provider": "html-embeds",
        "catalogUrl": "https://tellurideskiresort.com/webcams/",
        "fallbackUrl": "https://tellurideskiresort.com/webcams/"
      },
      "roads": {
        "provider": "cotrip",
        "label": "CDOT COtrip",
        "sourceLabel": "Open CDOT COtrip",
        "sourceUrl": "https://www.cotrip.org/",
        "coverage": "CDOT highway segments within approximately 35 km of this resort. This is not a full driving-route assessment; private access roads and parking may be maintained separately.",
        "coordinates": [
          37.938,
          -107.847
        ]
      },
      "availability": {
        "snowReport": "official-link",
        "cameras": "discoverable",
        "terrain": "local-map",
        "roadConditions": "official-link"
      },
      "seasonStatus": {
        "state": "preseason",
        "checkedAt": "2026-11-21T16:00:00Z",
        "validUntil": "2026-11-23T16:00:00Z",
        "sourceUrl": "https://tellurideskiresort.com/snow-report/",
        "openingDate": "2026-12-05"
      }
    },
    "epic-ut-park-city": {
      "name": "Park City",
      "coordinates": [
        40.652,
        -111.508
      ],
      "weather": {
        "provider": "noaa",
        "coordinates": [
          40.652,
          -111.508
        ],
        "timeZone": "America/Denver",
        "coordinateNote": "Approximate resort base area; weather grid may represent a nearby elevation."
      },
      "report": {
        "provider": "vail-page",
        "sourceUrl": "https://www.parkcitymountain.com/the-mountain/mountain-conditions/weather-report.aspx",
        "liftsUrl": "https://www.parkcitymountain.com/the-mountain/mountain-conditions/terrain-and-lift-status.aspx",
        "reviewedHours": {
          "season": 2026,
          "checkedAt": "2026-12-01T04:43:04.252078+00:00",
          "validUntil": "2026-12-08T04:43:04.252087+00:00",
          "sourceUrl": "https://www.parkcitymountain.com/explore-the-resort/about-the-resort/hours-of-operation.aspx",
          "label": "Published ski schedule · 9 AM–4 PM daily ski lifts"
        }
      },
      "cameras": {
        "provider": "html-embeds",
        "catalogUrl": "https://www.parkcitymountain.com/the-mountain/mountain-conditions/mountain-cams.aspx",
        "fallbackUrl": "https://www.parkcitymountain.com/the-mountain/mountain-conditions/mountain-cams.aspx"
      },
      "roads": {
        "provider": "udot",
        "label": "UDOT Traffic",
        "sourceLabel": "Open UDOT Traffic",
        "sourceUrl": "https://udottraffic.utah.gov/",
        "coverage": "Official statewide/province road reports. Resort access roads and parking may be maintained separately; choose the roads on your route.",
        "coordinates": [
          40.652,
          -111.508
        ]
      },
      "availability": {
        "snowReport": "connected",
        "cameras": "discoverable",
        "terrain": "local-map",
        "roadConditions": "official-link"
      },
      "seasonStatus": {
        "state": "unknown",
        "checkedAt": "2026-11-21T17:10:00Z",
        "validUntil": "2026-11-23T17:10:00Z",
        "sourceUrl": "https://www.onthesnow.com/epic-pass/projected-openings",
        "sourceLabel": "OnTheSnow · projected",
        "sourceUpdatedDate": null,
        "openingKind": "projected",
        "openingTba": false,
        "openingDate": "2026-11-27"
      }
    },
    "epic-vt-stowe": {
      "name": "Stowe",
      "coordinates": [
        44.531,
        -72.785
      ],
      "weather": {
        "provider": "noaa",
        "coordinates": [
          44.531,
          -72.785
        ],
        "timeZone": "America/New_York",
        "coordinateNote": "Approximate resort base area; weather grid may represent a nearby elevation."
      },
      "report": {
        "provider": "vail-page",
        "sourceUrl": "https://www.stowe.com/the-mountain/mountain-conditions/snow-and-weather-report.aspx",
        "liftsUrl": "https://www.stowe.com/the-mountain/mountain-conditions/terrain-and-lift-status.aspx",
        "winterNarrative": true,
        "timeZone": "America/New_York"
      },
      "cameras": {
        "provider": "html-embeds",
        "catalogUrl": "https://www.stowe.com/the-mountain/mountain-conditions/mountain-cams.aspx",
        "fallbackUrl": "https://www.stowe.com/the-mountain/mountain-conditions/mountain-cams.aspx"
      },
      "roads": {
        "provider": "link",
        "label": "New England 511",
        "sourceLabel": "Open New England 511",
        "sourceUrl": "https://newengland511.org/",
        "coverage": "Official statewide/province road reports. Resort access roads and parking may be maintained separately; choose the roads on your route."
      },
      "availability": {
        "snowReport": "connected",
        "cameras": "discoverable",
        "terrain": "official-map",
        "roadConditions": "official-link"
      },
      "seasonStatus": {
        "state": "unknown",
        "checkedAt": "2026-11-21T17:10:00Z",
        "validUntil": "2026-11-23T17:10:00Z",
        "sourceUrl": "https://www.onthesnow.com/epic-pass/projected-openings",
        "sourceLabel": "OnTheSnow · projected",
        "sourceUpdatedDate": null,
        "openingKind": "projected",
        "openingTba": false,
        "openingDate": "2026-11-25"
      }
    },
    "epic-vt-okemo": {
      "name": "Okemo",
      "coordinates": [
        43.402,
        -72.717
      ],
      "weather": {
        "provider": "noaa",
        "coordinates": [
          43.402,
          -72.717
        ],
        "timeZone": "America/New_York",
        "coordinateNote": "Approximate resort base area; weather grid may represent a nearby elevation."
      },
      "report": {
        "provider": "vail-page",
        "sourceUrl": "https://www.okemo.com/the-mountain/mountain-conditions/snow-and-weather-report.aspx",
        "liftsUrl": "https://www.okemo.com/the-mountain/mountain-conditions/lift-and-terrain-status.aspx",
        "winterNarrative": true,
        "timeZone": "America/New_York"
      },
      "cameras": {
        "provider": "html-embeds",
        "catalogUrl": "https://www.okemo.com/the-mountain/mountain-conditions/mountain-cams.aspx",
        "fallbackUrl": "https://www.okemo.com/the-mountain/mountain-conditions/mountain-cams.aspx"
      },
      "roads": {
        "provider": "link",
        "label": "New England 511",
        "sourceLabel": "Open New England 511",
        "sourceUrl": "https://newengland511.org/",
        "coverage": "Official statewide/province road reports. Resort access roads and parking may be maintained separately; choose the roads on your route."
      },
      "availability": {
        "snowReport": "connected",
        "cameras": "discoverable",
        "terrain": "official-map",
        "roadConditions": "official-link"
      },
      "seasonStatus": {
        "state": "unknown",
        "checkedAt": "2026-11-21T17:10:00Z",
        "validUntil": "2026-11-23T17:10:00Z",
        "sourceUrl": "https://www.onthesnow.com/epic-pass/projected-openings",
        "sourceLabel": "OnTheSnow · projected",
        "sourceUpdatedDate": null,
        "openingKind": "projected",
        "openingTba": false,
        "openingDate": "2026-11-25"
      }
    },
    "epic-vt-mount-snow": {
      "name": "Mount Snow",
      "coordinates": [
        42.969,
        -72.896
      ],
      "weather": {
        "provider": "noaa",
        "coordinates": [
          42.969,
          -72.896
        ],
        "timeZone": "America/New_York",
        "coordinateNote": "Approximate resort base area; weather grid may represent a nearby elevation."
      },
      "report": {
        "provider": "vail-page",
        "sourceUrl": "https://www.mountsnow.com/the-mountain/mountain-conditions/weather-report.aspx",
        "liftsUrl": "https://www.mountsnow.com/the-mountain/mountain-conditions/lift-and-terrain-status.aspx",
        "winterNarrative": true,
        "timeZone": "America/New_York"
      },
      "cameras": {
        "provider": "html-embeds",
        "catalogUrl": "https://www.mountsnow.com/the-mountain/mountain-conditions/mountain-cams.aspx",
        "fallbackUrl": "https://www.mountsnow.com/the-mountain/mountain-conditions/mountain-cams.aspx"
      },
      "roads": {
        "provider": "link",
        "label": "New England 511",
        "sourceLabel": "Open New England 511",
        "sourceUrl": "https://newengland511.org/",
        "coverage": "Official statewide/province road reports. Resort access roads and parking may be maintained separately; choose the roads on your route."
      },
      "availability": {
        "snowReport": "connected",
        "cameras": "discoverable",
        "terrain": "official-map",
        "roadConditions": "official-link"
      },
      "seasonStatus": {
        "state": "unknown",
        "checkedAt": "2026-11-21T17:10:00Z",
        "validUntil": "2026-11-23T17:10:00Z",
        "sourceUrl": "https://www.onthesnow.com/epic-pass/projected-openings",
        "sourceLabel": "OnTheSnow · projected",
        "sourceUpdatedDate": null,
        "openingKind": "projected",
        "openingTba": false,
        "openingDate": "2026-11-25"
      }
    },
    "epic-nh-attitash": {
      "name": "Attitash",
      "coordinates": [
        44.082,
        -71.23
      ],
      "weather": {
        "provider": "noaa",
        "coordinates": [
          44.082,
          -71.23
        ],
        "timeZone": "America/New_York",
        "coordinateNote": "Approximate resort base area; weather grid may represent a nearby elevation."
      },
      "report": {
        "provider": "vail-page",
        "sourceUrl": "https://www.attitash.com/the-mountain/mountain-conditions/snow-and-weather-report.aspx",
        "liftsUrl": "https://www.attitash.com/the-mountain/mountain-conditions/lift-and-terrain-status.aspx",
        "statusNotice": {
          "sourceUrl": "https://www.attitash.com/explore-the-resort/about-the-resort/hours-of-operation.aspx",
          "timeZone": "America/New_York",
          "season": 2026,
          "preopeningPattern": "NOT YET OPEN FOR THE 26/27 SEASON"
        }
      },
      "cameras": {
        "provider": "html-embeds",
        "catalogUrl": "https://www.attitash.com/the-mountain/mountain-conditions/mountain-cams.aspx",
        "fallbackUrl": "https://www.attitash.com/the-mountain/mountain-conditions/mountain-cams.aspx"
      },
      "roads": {
        "provider": "link",
        "label": "New England 511",
        "sourceLabel": "Open New England 511",
        "sourceUrl": "https://newengland511.org/",
        "coverage": "Official statewide/province road reports. Resort access roads and parking may be maintained separately; choose the roads on your route."
      },
      "availability": {
        "snowReport": "connected",
        "cameras": "discoverable",
        "terrain": "official-map",
        "roadConditions": "official-link"
      },
      "seasonStatus": {
        "state": "unknown",
        "checkedAt": "2026-11-21T17:10:00Z",
        "validUntil": "2026-11-23T17:10:00Z",
        "sourceUrl": "https://www.onthesnow.com/epic-pass/projected-openings",
        "sourceLabel": "OnTheSnow · projected",
        "sourceUpdatedDate": null,
        "openingKind": "projected",
        "openingTba": false,
        "openingDate": "2026-12-04"
      }
    },
    "epic-nh-crotched-mountain": {
      "name": "Crotched Mountain",
      "coordinates": [
        43.012,
        -71.879
      ],
      "weather": {
        "provider": "noaa",
        "coordinates": [
          43.012,
          -71.879
        ],
        "timeZone": "America/New_York",
        "coordinateNote": "Approximate resort base area; weather grid may represent a nearby elevation."
      },
      "report": {
        "provider": "vail-page",
        "sourceUrl": "https://www.crotchedmtn.com/the-mountain/mountain-conditions/snow-and-weather-report.aspx",
        "liftsUrl": "https://www.crotchedmtn.com/the-mountain/mountain-conditions/lift-and-terrain-status.aspx",
        "statusNotice": {
          "sourceUrl": "https://www.crotchedmtn.com/explore-the-resort/about-the-resort/hours-of-operation.aspx",
          "timeZone": "America/New_York",
          "season": 2026,
          "preopeningPattern": "Not Yet Open For The 26/27 Season"
        }
      },
      "cameras": {
        "provider": "html-embeds",
        "catalogUrl": "https://www.crotchedmtn.com/the-mountain/mountain-conditions/mountain-cams.aspx",
        "fallbackUrl": "https://www.crotchedmtn.com/the-mountain/mountain-conditions/mountain-cams.aspx"
      },
      "roads": {
        "provider": "link",
        "label": "New England 511",
        "sourceLabel": "Open New England 511",
        "sourceUrl": "https://newengland511.org/",
        "coverage": "Official statewide/province road reports. Resort access roads and parking may be maintained separately; choose the roads on your route."
      },
      "availability": {
        "snowReport": "connected",
        "cameras": "discoverable",
        "terrain": "official-map",
        "roadConditions": "official-link"
      },
      "seasonStatus": {
        "state": "unknown",
        "checkedAt": "2026-11-21T17:10:00Z",
        "validUntil": "2026-11-23T17:10:00Z",
        "sourceUrl": "https://www.onthesnow.com/epic-pass/projected-openings",
        "sourceLabel": "OnTheSnow · projected",
        "sourceUpdatedDate": null,
        "openingKind": "projected",
        "openingTba": false,
        "openingDate": "2026-12-11"
      }
    },
    "epic-nh-wildcat": {
      "name": "Wildcat",
      "coordinates": [
        44.264,
        -71.239
      ],
      "weather": {
        "provider": "noaa",
        "coordinates": [
          44.264,
          -71.239
        ],
        "timeZone": "America/New_York",
        "coordinateNote": "Approximate resort base area; weather grid may represent a nearby elevation."
      },
      "report": {
        "provider": "vail-page",
        "sourceUrl": "https://www.skiwildcat.com/the-mountain/mountain-conditions/snow-and-weather-report.aspx",
        "liftsUrl": "https://www.skiwildcat.com/the-mountain/mountain-conditions/lift-and-terrain-status.aspx",
        "statusNotice": {
          "sourceUrl": "https://www.skiwildcat.com/explore-the-resort/about-the-resort/hours-of-operation.aspx",
          "timeZone": "America/New_York",
          "season": 2026,
          "preopeningPattern": "not yet open for the 2026/2027 winter season"
        }
      },
      "cameras": {
        "provider": "html-embeds",
        "catalogUrl": "https://www.skiwildcat.com/the-mountain/mountain-conditions/mountain-cams.aspx",
        "fallbackUrl": "https://www.skiwildcat.com/the-mountain/mountain-conditions/mountain-cams.aspx"
      },
      "roads": {
        "provider": "link",
        "label": "New England 511",
        "sourceLabel": "Open New England 511",
        "sourceUrl": "https://newengland511.org/",
        "coverage": "Official statewide/province road reports. Resort access roads and parking may be maintained separately; choose the roads on your route."
      },
      "availability": {
        "snowReport": "connected",
        "cameras": "discoverable",
        "terrain": "official-map",
        "roadConditions": "official-link"
      },
      "seasonStatus": {
        "state": "unknown",
        "checkedAt": "2026-11-21T17:10:00Z",
        "validUntil": "2026-11-23T17:10:00Z",
        "sourceUrl": "https://www.onthesnow.com/epic-pass/projected-openings",
        "sourceLabel": "OnTheSnow · projected",
        "sourceUpdatedDate": null,
        "openingKind": "projected",
        "openingTba": false,
        "openingDate": "2026-12-02"
      }
    },
    "epic-nh-mount-sunapee": {
      "name": "Mount Sunapee",
      "coordinates": [
        43.331,
        -72.08
      ],
      "weather": {
        "provider": "noaa",
        "coordinates": [
          43.331,
          -72.08
        ],
        "timeZone": "America/New_York",
        "coordinateNote": "Approximate resort base area; weather grid may represent a nearby elevation."
      },
      "report": {
        "provider": "vail-page",
        "sourceUrl": "https://www.mountsunapee.com/the-mountain/mountain-conditions/snow-and-weather-report.aspx",
        "liftsUrl": "https://www.mountsunapee.com/the-mountain/mountain-conditions/lift-and-terrain-status.aspx",
        "statusNotice": {
          "sourceUrl": "https://www.mountsunapee.com/explore-the-resort/about-the-resort/hours-of-operation.aspx",
          "timeZone": "America/New_York",
          "season": 2026,
          "preopeningPattern": "Not Yet Open for the 26/27 Season"
        }
      },
      "cameras": {
        "provider": "html-embeds",
        "catalogUrl": "https://www.mountsunapee.com/the-mountain/mountain-conditions/mountain-cams.aspx",
        "fallbackUrl": "https://www.mountsunapee.com/the-mountain/mountain-conditions/mountain-cams.aspx"
      },
      "roads": {
        "provider": "link",
        "label": "New England 511",
        "sourceLabel": "Open New England 511",
        "sourceUrl": "https://newengland511.org/",
        "coverage": "Official statewide/province road reports. Resort access roads and parking may be maintained separately; choose the roads on your route."
      },
      "availability": {
        "snowReport": "connected",
        "cameras": "discoverable",
        "terrain": "official-map",
        "roadConditions": "official-link"
      },
      "seasonStatus": {
        "state": "unknown",
        "checkedAt": "2026-11-21T17:10:00Z",
        "validUntil": "2026-11-23T17:10:00Z",
        "sourceUrl": "https://www.onthesnow.com/epic-pass/projected-openings",
        "sourceLabel": "OnTheSnow · projected",
        "sourceUpdatedDate": null,
        "openingKind": "projected",
        "openingTba": false,
        "openingDate": "2026-12-04"
      }
    },
    "epic-ny-hunter-mountain": {
      "name": "Hunter Mountain",
      "coordinates": [
        42.203,
        -74.224
      ],
      "weather": {
        "provider": "noaa",
        "coordinates": [
          42.203,
          -74.224
        ],
        "timeZone": "America/New_York",
        "coordinateNote": "Approximate resort base area; weather grid may represent a nearby elevation."
      },
      "report": {
        "provider": "vail-page",
        "sourceUrl": "https://www.huntermtn.com/the-mountain/mountain-conditions/snow-and-weather-report.aspx",
        "liftsUrl": "https://www.huntermtn.com/the-mountain/mountain-conditions/lift-and-terrain-status.aspx"
      },
      "cameras": {
        "provider": "html-embeds",
        "catalogUrl": "https://www.huntermtn.com/the-mountain/mountain-conditions/mountain-cams.aspx",
        "fallbackUrl": "https://www.huntermtn.com/the-mountain/mountain-conditions/mountain-cams.aspx"
      },
      "roads": {
        "provider": "link",
        "label": "511NY",
        "sourceLabel": "Open 511NY",
        "sourceUrl": "https://511ny.org/",
        "coverage": "Official statewide/province road reports. Resort access roads and parking may be maintained separately; choose the roads on your route."
      },
      "availability": {
        "snowReport": "connected",
        "cameras": "discoverable",
        "terrain": "official-map",
        "roadConditions": "official-link"
      },
      "seasonStatus": {
        "state": "unknown",
        "checkedAt": "2026-11-21T17:10:00Z",
        "validUntil": "2026-11-23T17:10:00Z",
        "sourceUrl": "https://www.onthesnow.com/epic-pass/projected-openings",
        "sourceLabel": "OnTheSnow · projected",
        "sourceUpdatedDate": null,
        "openingKind": "projected",
        "openingTba": false,
        "openingDate": "2026-11-25"
      }
    },
    "epic-mn-afton-alps": {
      "name": "Afton Alps",
      "coordinates": [
        44.853,
        -92.787
      ],
      "weather": {
        "provider": "noaa",
        "coordinates": [
          44.853,
          -92.787
        ],
        "timeZone": "America/Chicago",
        "coordinateNote": "Approximate resort base area; weather grid may represent a nearby elevation."
      },
      "report": {
        "provider": "vail-page",
        "sourceUrl": "https://www.aftonalps.com/the-mountain/mountain-conditions/snow-and-weather-report.aspx",
        "liftsUrl": "https://www.aftonalps.com/the-mountain/mountain-conditions/lift-and-terrain-status.aspx",
        "hoursUrl": "https://www.aftonalps.com/explore-the-resort/about-the-resort/hours-of-operation.aspx",
        "hoursSchedule": {
          "season": 2026,
          "pattern": "2026/27 season hours.{0,700}11/30 - 12/4: 3pm-8pm",
          "label": "3:00 PM–8:00 PM · opening week Nov 30–Dec 4",
          "validFrom": "2026-11-30T06:00:00Z",
          "validUntil": "2026-12-05T06:00:00Z"
        }
      },
      "cameras": {
        "provider": "html-embeds",
        "catalogUrl": "https://www.aftonalps.com/the-mountain/mountain-conditions/mountain-cams.aspx",
        "fallbackUrl": "https://www.aftonalps.com/the-mountain/mountain-conditions/mountain-cams.aspx"
      },
      "roads": {
        "provider": "link",
        "label": "Minnesota 511",
        "sourceLabel": "Open Minnesota 511",
        "sourceUrl": "https://511mn.org/",
        "coverage": "Official statewide/province road reports. Resort access roads and parking may be maintained separately; choose the roads on your route."
      },
      "availability": {
        "snowReport": "connected",
        "cameras": "discoverable",
        "terrain": "official-map",
        "roadConditions": "official-link"
      },
      "seasonStatus": {
        "state": "unknown",
        "checkedAt": "2026-11-21T17:10:00Z",
        "validUntil": "2026-11-23T17:10:00Z",
        "sourceUrl": "https://www.onthesnow.com/epic-pass/projected-openings",
        "sourceLabel": "OnTheSnow · projected",
        "sourceUpdatedDate": null,
        "openingKind": "projected",
        "openingTba": false,
        "openingDate": "2026-11-27"
      }
    },
    "epic-mi-mt-brighton": {
      "name": "Mt. Brighton",
      "coordinates": [
        42.54,
        -83.811
      ],
      "weather": {
        "provider": "noaa",
        "coordinates": [
          42.54,
          -83.811
        ],
        "timeZone": "America/New_York",
        "coordinateNote": "Approximate resort base area; weather grid may represent a nearby elevation."
      },
      "report": {
        "provider": "vail-page",
        "sourceUrl": "https://www.mtbrighton.com/the-mountain/mountain-conditions/snow-and-weather-report.aspx",
        "liftsUrl": "https://www.mtbrighton.com/the-mountain/mountain-conditions/lift-and-terrain-status.aspx",
        "statusNotice": {
          "sourceUrl": "https://www.mtbrighton.com/explore-the-resort/about-the-resort/hours-of-operation.aspx",
          "season": 2026,
          "preopeningPattern": "Stay tuned for an opening announcement",
          "note": "Opening announcement pending; ski lift hours not yet confirmed."
        }
      },
      "cameras": {
        "provider": "html-embeds",
        "catalogUrl": "https://www.mtbrighton.com/the-mountain/mountain-conditions/mountain-cams.aspx",
        "fallbackUrl": "https://www.mtbrighton.com/the-mountain/mountain-conditions/mountain-cams.aspx"
      },
      "roads": {
        "provider": "link",
        "label": "MDOT Mi Drive",
        "sourceLabel": "Open MDOT Mi Drive",
        "sourceUrl": "https://mdotjboss.state.mi.us/MiDrive/map",
        "coverage": "Official statewide/province road reports. Resort access roads and parking may be maintained separately; choose the roads on your route."
      },
      "availability": {
        "snowReport": "connected",
        "cameras": "discoverable",
        "terrain": "official-map",
        "roadConditions": "official-link"
      },
      "seasonStatus": {
        "state": "unknown",
        "checkedAt": "2026-11-21T17:10:00Z",
        "validUntil": "2026-11-23T17:10:00Z",
        "sourceUrl": "https://www.onthesnow.com/epic-pass/projected-openings",
        "sourceLabel": "OnTheSnow · projected",
        "sourceUpdatedDate": null,
        "openingKind": "projected",
        "openingTba": false,
        "openingDate": "2026-12-09"
      }
    },
    "epic-oh-mad-river-mountain": {
      "name": "Mad River Mountain",
      "coordinates": [
        40.317,
        -83.677
      ],
      "weather": {
        "provider": "noaa",
        "coordinates": [
          40.317,
          -83.677
        ],
        "timeZone": "America/New_York",
        "coordinateNote": "Approximate resort base area; weather grid may represent a nearby elevation."
      },
      "report": {
        "provider": "vail-page",
        "sourceUrl": "https://www.skimadriver.com/the-mountain/mountain-conditions/snow-and-weather-report.aspx",
        "liftsUrl": "https://www.skimadriver.com/the-mountain/mountain-conditions/lift-and-terrain-status.aspx",
        "statusNotice": {
          "sourceUrl": "https://www.skimadriver.com/explore-the-resort/about-the-resort/hours-of-operation.aspx",
          "timeZone": "America/New_York",
          "season": 2026,
          "preopeningPattern": "Stay tuned for our opening annoucement 26/27"
        }
      },
      "cameras": {
        "provider": "html-embeds",
        "catalogUrl": "https://www.skimadriver.com/the-mountain/mountain-conditions/mountain-cams.aspx",
        "fallbackUrl": "https://www.skimadriver.com/the-mountain/mountain-conditions/mountain-cams.aspx"
      },
      "roads": {
        "provider": "link",
        "label": "OHGO",
        "sourceLabel": "Open OHGO",
        "sourceUrl": "https://www.ohgo.com/",
        "coverage": "Official statewide/province road reports. Resort access roads and parking may be maintained separately; choose the roads on your route."
      },
      "availability": {
        "snowReport": "connected",
        "cameras": "discoverable",
        "terrain": "official-map",
        "roadConditions": "official-link"
      },
      "seasonStatus": {
        "state": "unknown",
        "checkedAt": "2026-11-21T17:10:00Z",
        "validUntil": "2026-11-23T17:10:00Z",
        "sourceUrl": "https://www.onthesnow.com/epic-pass/projected-openings",
        "sourceLabel": "OnTheSnow · projected",
        "sourceUpdatedDate": null,
        "openingKind": "projected",
        "openingTba": false,
        "openingDate": "2026-12-11"
      }
    },
    "epic-oh-alpine-valley": {
      "name": "Alpine Valley",
      "coordinates": [
        41.528,
        -81.259
      ],
      "weather": {
        "provider": "noaa",
        "coordinates": [
          41.528,
          -81.259
        ],
        "timeZone": "America/New_York",
        "coordinateNote": "Approximate resort base area; weather grid may represent a nearby elevation."
      },
      "report": {
        "provider": "vail-page",
        "sourceUrl": "https://www.alpinevalleyohio.com/the-mountain/mountain-conditions/snow-and-weather-report.aspx",
        "liftsUrl": "https://www.alpinevalleyohio.com/the-mountain/mountain-conditions/lift-and-terrain-status.aspx",
        "statusNotice": {
          "sourceUrl": "https://www.alpinevalleyohio.com/explore-the-resort/about-the-resort/hours-of-operation.aspx",
          "timeZone": "America/New_York",
          "season": 2026,
          "preopeningPattern": "Stay tuned for our opening announcement WINTER 26/27"
        }
      },
      "cameras": {
        "provider": "html-embeds",
        "catalogUrl": "https://www.alpinevalleyohio.com/the-mountain/mountain-conditions/mountain-cams.aspx",
        "fallbackUrl": "https://www.alpinevalleyohio.com/the-mountain/mountain-conditions/mountain-cams.aspx"
      },
      "roads": {
        "provider": "link",
        "label": "OHGO",
        "sourceLabel": "Open OHGO",
        "sourceUrl": "https://www.ohgo.com/",
        "coverage": "Official statewide/province road reports. Resort access roads and parking may be maintained separately; choose the roads on your route."
      },
      "availability": {
        "snowReport": "connected",
        "cameras": "discoverable",
        "terrain": "official-map",
        "roadConditions": "official-link"
      },
      "seasonStatus": {
        "state": "unknown",
        "checkedAt": "2026-11-21T17:10:00Z",
        "validUntil": "2026-11-23T17:10:00Z",
        "sourceUrl": "https://www.onthesnow.com/epic-pass/projected-openings",
        "sourceLabel": "OnTheSnow · projected",
        "sourceUpdatedDate": null,
        "openingKind": "projected",
        "openingTba": false,
        "openingDate": "2026-12-30"
      }
    },
    "epic-oh-boston-mills": {
      "name": "Boston Mills",
      "coordinates": [
        41.264,
        -81.564
      ],
      "weather": {
        "provider": "noaa",
        "coordinates": [
          41.264,
          -81.564
        ],
        "timeZone": "America/New_York",
        "coordinateNote": "Approximate resort base area; weather grid may represent a nearby elevation."
      },
      "report": {
        "provider": "official-status-page",
        "sourceUrl": "https://www.bmbw.com/explore-the-resort/about-the-resort/hours-of-operation.aspx",
        "statusNotice": {
          "season": 2026,
          "preopeningPattern": "STAY TUNED FOR OUR OPENING ANNOUNCEMENT Winter 26/27",
          "note": "Winter2026/27 opening announcement and individual mountain hours pending."
        },
        "coverageNote": "Shared current-season opening notice applies to both mountains; empty individual lift inventories are not treated as zero."
      },
      "cameras": {
        "provider": "html-embeds",
        "catalogUrl": "https://www.bmbw.com/the-mountain/mountain-conditions/mountain-cams.aspx",
        "fallbackUrl": "https://www.bmbw.com/the-mountain/mountain-conditions/mountain-cams.aspx"
      },
      "roads": {
        "provider": "link",
        "label": "OHGO",
        "sourceLabel": "Open OHGO",
        "sourceUrl": "https://www.ohgo.com/",
        "coverage": "Official statewide/province road reports. Resort access roads and parking may be maintained separately; choose the roads on your route."
      },
      "availability": {
        "snowReport": "official-link",
        "cameras": "discoverable",
        "terrain": "official-map",
        "roadConditions": "official-link"
      },
      "seasonStatus": {
        "state": "unknown",
        "checkedAt": "2026-11-21T17:10:00Z",
        "validUntil": "2026-11-23T17:10:00Z",
        "sourceUrl": "https://www.onthesnow.com/epic-pass/projected-openings",
        "sourceLabel": "OnTheSnow · projected",
        "sourceUpdatedDate": null,
        "openingKind": "projected",
        "openingTba": false,
        "openingDate": "2026-12-18"
      }
    },
    "epic-oh-brandywine": {
      "name": "Brandywine",
      "coordinates": [
        41.284,
        -81.554
      ],
      "weather": {
        "provider": "noaa",
        "coordinates": [
          41.284,
          -81.554
        ],
        "timeZone": "America/New_York",
        "coordinateNote": "Approximate resort base area; weather grid may represent a nearby elevation."
      },
      "report": {
        "provider": "official-status-page",
        "sourceUrl": "https://www.bmbw.com/explore-the-resort/about-the-resort/hours-of-operation.aspx",
        "statusNotice": {
          "season": 2026,
          "preopeningPattern": "STAY TUNED FOR OUR OPENING ANNOUNCEMENT Winter 26/27",
          "note": "Winter2026/27 opening announcement and individual mountain hours pending."
        },
        "coverageNote": "Shared current-season opening notice applies to both mountains; empty individual lift inventories are not treated as zero."
      },
      "cameras": {
        "provider": "html-embeds",
        "catalogUrl": "https://www.bmbw.com/the-mountain/mountain-conditions/mountain-cams.aspx",
        "fallbackUrl": "https://www.bmbw.com/the-mountain/mountain-conditions/mountain-cams.aspx"
      },
      "roads": {
        "provider": "link",
        "label": "OHGO",
        "sourceLabel": "Open OHGO",
        "sourceUrl": "https://www.ohgo.com/",
        "coverage": "Official statewide/province road reports. Resort access roads and parking may be maintained separately; choose the roads on your route."
      },
      "availability": {
        "snowReport": "official-link",
        "cameras": "discoverable",
        "terrain": "official-map",
        "roadConditions": "official-link"
      },
      "seasonStatus": {
        "state": "unknown",
        "checkedAt": "2026-11-21T17:10:00Z",
        "validUntil": "2026-11-23T17:10:00Z",
        "sourceUrl": "https://www.onthesnow.com/epic-pass/projected-openings",
        "sourceLabel": "OnTheSnow · projected",
        "sourceUpdatedDate": null,
        "openingKind": "projected",
        "openingTba": false,
        "openingDate": "2026-12-26"
      }
    },
    "epic-wi-wilmot-mountain": {
      "name": "Wilmot Mountain",
      "coordinates": [
        42.499,
        -88.188
      ],
      "weather": {
        "provider": "noaa",
        "coordinates": [
          42.499,
          -88.188
        ],
        "timeZone": "America/Chicago",
        "coordinateNote": "Approximate resort base area; weather grid may represent a nearby elevation."
      },
      "report": {
        "provider": "vail-page",
        "sourceUrl": "https://www.wilmotmountain.com/the-mountain/mountain-conditions/snow-and-weather-report.aspx",
        "liftsUrl": "https://www.wilmotmountain.com/the-mountain/mountain-conditions/lift-and-terrain-status.aspx",
        "statusNotice": {
          "sourceUrl": "https://www.wilmotmountain.com/explore-the-resort/about-the-resort/hours-of-operation.aspx",
          "timeZone": "America/Chicago",
          "season": 2026,
          "preopeningPattern": "2026/27 season hours are coming soon"
        }
      },
      "cameras": {
        "provider": "html-embeds",
        "catalogUrl": "https://www.wilmotmountain.com/the-mountain/mountain-conditions/mountain-cams.aspx",
        "fallbackUrl": "https://www.wilmotmountain.com/the-mountain/mountain-conditions/mountain-cams.aspx"
      },
      "roads": {
        "provider": "link",
        "label": "511 Wisconsin",
        "sourceLabel": "Open 511 Wisconsin",
        "sourceUrl": "https://511wi.gov/",
        "coverage": "Official statewide/province road reports. Resort access roads and parking may be maintained separately; choose the roads on your route."
      },
      "availability": {
        "snowReport": "connected",
        "cameras": "discoverable",
        "terrain": "official-map",
        "roadConditions": "official-link"
      },
      "seasonStatus": {
        "state": "unknown",
        "checkedAt": "2026-11-21T17:10:00Z",
        "validUntil": "2026-11-23T17:10:00Z",
        "sourceUrl": "https://www.onthesnow.com/epic-pass/projected-openings",
        "sourceLabel": "OnTheSnow · projected",
        "sourceUpdatedDate": null,
        "openingKind": "projected",
        "openingTba": false,
        "openingDate": "2026-12-04"
      }
    },
    "epic-mo-snow-creek": {
      "name": "Snow Creek",
      "coordinates": [
        39.469,
        -94.97
      ],
      "weather": {
        "provider": "noaa",
        "coordinates": [
          39.469,
          -94.97
        ],
        "timeZone": "America/Chicago",
        "coordinateNote": "Approximate resort base area; weather grid may represent a nearby elevation."
      },
      "report": {
        "provider": "vail-page",
        "sourceUrl": "https://www.skisnowcreek.com/the-mountain/mountain-conditions/snow-and-weather-report.aspx",
        "liftsUrl": "https://www.skisnowcreek.com/the-mountain/mountain-conditions/lift-and-terrain-status.aspx",
        "statusNotice": {
          "sourceUrl": "https://www.skisnowcreek.com/explore-the-resort/about-the-resort/hours-of-operation.aspx",
          "timeZone": "America/Chicago",
          "season": 2026,
          "preopeningPattern": "not yet opened for the 26/27 season"
        }
      },
      "cameras": {
        "provider": "html-embeds",
        "catalogUrl": "https://www.skisnowcreek.com/the-mountain/mountain-conditions/mountain-cams.aspx",
        "fallbackUrl": "https://www.skisnowcreek.com/the-mountain/mountain-conditions/mountain-cams.aspx"
      },
      "roads": {
        "provider": "link",
        "label": "MoDOT Traveler Information",
        "sourceLabel": "Open MoDOT Traveler Information",
        "sourceUrl": "https://traveler.modot.org/map/",
        "coverage": "Official statewide/province road reports. Resort access roads and parking may be maintained separately; choose the roads on your route."
      },
      "availability": {
        "snowReport": "connected",
        "cameras": "discoverable",
        "terrain": "official-map",
        "roadConditions": "official-link"
      },
      "seasonStatus": {
        "state": "unknown",
        "checkedAt": "2026-11-21T17:10:00Z",
        "validUntil": "2026-11-23T17:10:00Z",
        "sourceUrl": "https://www.onthesnow.com/epic-pass/projected-openings",
        "sourceLabel": "OnTheSnow · projected",
        "sourceUpdatedDate": null,
        "openingKind": "projected",
        "openingTba": false,
        "openingDate": "2026-12-26"
      }
    },
    "epic-mo-hidden-valley": {
      "name": "Hidden Valley",
      "coordinates": [
        38.536,
        -90.65
      ],
      "weather": {
        "provider": "noaa",
        "coordinates": [
          38.536,
          -90.65
        ],
        "timeZone": "America/Chicago",
        "coordinateNote": "Approximate resort base area; weather grid may represent a nearby elevation."
      },
      "report": {
        "provider": "vail-page",
        "sourceUrl": "https://www.hiddenvalleyski.com/the-mountain/mountain-conditions/snow-and-weather-report.aspx",
        "liftsUrl": "https://www.hiddenvalleyski.com/the-mountain/mountain-conditions/lift-and-terrain-status.aspx"
      },
      "cameras": {
        "provider": "html-embeds",
        "catalogUrl": "https://www.hiddenvalleyski.com/the-mountain/mountain-conditions/mountain-cams.aspx",
        "fallbackUrl": "https://www.hiddenvalleyski.com/the-mountain/mountain-conditions/mountain-cams.aspx"
      },
      "roads": {
        "provider": "link",
        "label": "MoDOT Traveler Information",
        "sourceLabel": "Open MoDOT Traveler Information",
        "sourceUrl": "https://traveler.modot.org/map/",
        "coverage": "Official statewide/province road reports. Resort access roads and parking may be maintained separately; choose the roads on your route."
      },
      "availability": {
        "snowReport": "connected",
        "cameras": "discoverable",
        "terrain": "official-map",
        "roadConditions": "official-link"
      },
      "seasonStatus": {
        "state": "unknown",
        "checkedAt": "2026-11-21T17:10:00Z",
        "validUntil": "2026-11-23T17:10:00Z",
        "sourceUrl": "https://www.onthesnow.com/epic-pass/projected-openings",
        "sourceLabel": "OnTheSnow · projected",
        "sourceUpdatedDate": null,
        "openingKind": "projected",
        "openingTba": false,
        "openingDate": "2026-12-12"
      }
    },
    "epic-in-paoli-peaks": {
      "name": "Paoli Peaks",
      "coordinates": [
        38.537,
        -86.501
      ],
      "weather": {
        "provider": "noaa",
        "coordinates": [
          38.537,
          -86.501
        ],
        "timeZone": "America/New_York",
        "coordinateNote": "Approximate resort base area; weather grid may represent a nearby elevation."
      },
      "report": {
        "provider": "vail-page",
        "sourceUrl": "https://www.paolipeaks.com/the-mountain/mountain-conditions/snow-and-weather-report.aspx",
        "liftsUrl": "https://www.paolipeaks.com/the-mountain/mountain-conditions/lift-and-terrain-status.aspx",
        "statusNotice": {
          "sourceUrl": "https://www.paolipeaks.com/explore-the-resort/about-the-resort/hours-of-operation.aspx",
          "timeZone": "America/New_York",
          "season": 2026,
          "preopeningPattern": "STAY TUNED FOR OPENING ANNOUNCEMENT 26/27"
        }
      },
      "cameras": {
        "provider": "html-embeds",
        "catalogUrl": "https://www.paolipeaks.com/the-mountain/mountain-conditions/mountain-cams.aspx",
        "fallbackUrl": "https://www.paolipeaks.com/the-mountain/mountain-conditions/mountain-cams.aspx"
      },
      "roads": {
        "provider": "link",
        "label": "Indiana 511",
        "sourceLabel": "Open Indiana 511",
        "sourceUrl": "https://511in.org/",
        "coverage": "Official statewide/province road reports. Resort access roads and parking may be maintained separately; choose the roads on your route."
      },
      "availability": {
        "snowReport": "connected",
        "cameras": "discoverable",
        "terrain": "official-map",
        "roadConditions": "official-link"
      },
      "seasonStatus": {
        "state": "unknown",
        "checkedAt": "2026-11-21T17:10:00Z",
        "validUntil": "2026-11-23T17:10:00Z",
        "sourceUrl": "https://www.onthesnow.com/epic-pass/projected-openings",
        "sourceLabel": "OnTheSnow · projected",
        "sourceUpdatedDate": null,
        "openingKind": "projected",
        "openingTba": false,
        "openingDate": "2026-12-18"
      }
    },
    "epic-pa-seven-springs": {
      "name": "Seven Springs",
      "coordinates": [
        40.023,
        -79.298
      ],
      "weather": {
        "provider": "noaa",
        "coordinates": [
          40.023,
          -79.298
        ],
        "timeZone": "America/New_York",
        "coordinateNote": "Approximate resort base area; weather grid may represent a nearby elevation."
      },
      "report": {
        "provider": "vail-page",
        "sourceUrl": "https://www.7springs.com/the-mountain/mountain-conditions/snow-and-weather-report.aspx",
        "liftsUrl": "https://www.7springs.com/the-mountain/mountain-conditions/lift-and-terrain-status.aspx"
      },
      "cameras": {
        "provider": "html-embeds",
        "catalogUrl": "https://www.7springs.com/the-mountain/mountain-conditions/mountain-cams.aspx",
        "fallbackUrl": "https://www.7springs.com/the-mountain/mountain-conditions/mountain-cams.aspx"
      },
      "roads": {
        "provider": "link",
        "label": "511PA",
        "sourceLabel": "Open 511PA",
        "sourceUrl": "https://www.511pa.com/",
        "coverage": "Official statewide/province road reports. Resort access roads and parking may be maintained separately; choose the roads on your route."
      },
      "availability": {
        "snowReport": "connected",
        "cameras": "discoverable",
        "terrain": "official-map",
        "roadConditions": "official-link"
      },
      "seasonStatus": {
        "state": "unknown",
        "checkedAt": "2026-11-21T17:10:00Z",
        "validUntil": "2026-11-23T17:10:00Z",
        "sourceUrl": "https://www.onthesnow.com/epic-pass/projected-openings",
        "sourceLabel": "OnTheSnow · projected",
        "sourceUpdatedDate": null,
        "openingKind": "projected",
        "openingTba": false,
        "openingDate": "2026-12-05"
      }
    },
    "epic-pa-laurel-mountain": {
      "name": "Laurel Mountain",
      "coordinates": [
        40.162,
        -79.165
      ],
      "weather": {
        "provider": "noaa",
        "coordinates": [
          40.162,
          -79.165
        ],
        "timeZone": "America/New_York",
        "coordinateNote": "Approximate resort base area; weather grid may represent a nearby elevation."
      },
      "report": {
        "provider": "vail-page",
        "sourceUrl": "https://www.laurelmountainski.com/the-mountain/mountain-conditions/snow-and-weather-report.aspx",
        "liftsUrl": "https://www.laurelmountainski.com/the-mountain/mountain-conditions/lift-and-terrain-status.aspx"
      },
      "cameras": {
        "provider": "html-embeds",
        "catalogUrl": "https://www.laurelmountainski.com/the-mountain/mountain-conditions/mountain-cams.aspx",
        "fallbackUrl": "https://www.laurelmountainski.com/the-mountain/mountain-conditions/mountain-cams.aspx"
      },
      "roads": {
        "provider": "link",
        "label": "511PA",
        "sourceLabel": "Open 511PA",
        "sourceUrl": "https://www.511pa.com/",
        "coverage": "Official statewide/province road reports. Resort access roads and parking may be maintained separately; choose the roads on your route."
      },
      "availability": {
        "snowReport": "connected",
        "cameras": "discoverable",
        "terrain": "official-map",
        "roadConditions": "official-link"
      }
    },
    "epic-pa-liberty-mountain": {
      "name": "Liberty Mountain",
      "coordinates": [
        39.758,
        -77.375
      ],
      "weather": {
        "provider": "noaa",
        "coordinates": [
          39.758,
          -77.375
        ],
        "timeZone": "America/New_York",
        "coordinateNote": "Approximate resort base area; weather grid may represent a nearby elevation."
      },
      "report": {
        "provider": "vail-page",
        "sourceUrl": "https://www.libertymountainresort.com/the-mountain/mountain-conditions/snow-and-weather-report.aspx",
        "liftsUrl": "https://www.libertymountainresort.com/the-mountain/mountain-conditions/lift-and-terrain-status.aspx",
        "statusNotice": {
          "sourceUrl": "https://www.libertymountainresort.com/explore-the-resort/about-the-resort/hours-of-operation.aspx",
          "season": 2026,
          "preopeningPattern": "the Season is right around the corner!.{0,6000}Ticket Office 2026-27 Season Hours",
          "note": "Upcoming winter schedule published; opening date remains pending."
        },
        "hoursUrl": "https://www.libertymountainresort.com/explore-the-resort/about-the-resort/hours-of-operation.aspx",
        "hoursSchedule": {
          "season": 2026,
          "pattern": "Upcoming Winter Hours of Operations:.{0,80}Monday - Wednesday: 9AM - 8PM Thursday: 9AM - 9PM Friday: 9AM - 10PM Saturday: 8AM - 10PM Sunday: 8AM - 8PM.{0,6000}Ticket Office 2026-27",
          "label": "Planned winter skiing: Mon–Wed 9 AM–8 PM; Thu 9 AM–9 PM; Fri 9 AM–10 PM; Sat 8 AM–10 PM; Sun 8 AM–8 PM. Holiday exceptions; opening pending.",
          "validUntil": "2027-04-01T04:00:00Z"
        }
      },
      "cameras": {
        "provider": "html-embeds",
        "catalogUrl": "https://www.libertymountainresort.com/the-mountain/mountain-conditions/mountain-cams.aspx",
        "fallbackUrl": "https://www.libertymountainresort.com/the-mountain/mountain-conditions/mountain-cams.aspx"
      },
      "roads": {
        "provider": "link",
        "label": "511PA",
        "sourceLabel": "Open 511PA",
        "sourceUrl": "https://www.511pa.com/",
        "coverage": "Official statewide/province road reports. Resort access roads and parking may be maintained separately; choose the roads on your route."
      },
      "availability": {
        "snowReport": "connected",
        "cameras": "discoverable",
        "terrain": "official-map",
        "roadConditions": "official-link"
      },
      "seasonStatus": {
        "state": "unknown",
        "checkedAt": "2026-11-21T17:10:00Z",
        "validUntil": "2026-11-23T17:10:00Z",
        "sourceUrl": "https://www.onthesnow.com/epic-pass/projected-openings",
        "sourceLabel": "OnTheSnow · projected",
        "sourceUpdatedDate": null,
        "openingKind": "projected",
        "openingTba": false,
        "openingDate": "2026-12-19"
      }
    },
    "epic-pa-hidden-valley": {
      "name": "Hidden Valley",
      "coordinates": [
        40.059,
        -79.259
      ],
      "weather": {
        "provider": "noaa",
        "coordinates": [
          40.059,
          -79.259
        ],
        "timeZone": "America/New_York",
        "coordinateNote": "Approximate resort base area; weather grid may represent a nearby elevation."
      },
      "report": {
        "provider": "vail-page",
        "sourceUrl": "https://www.hiddenvalleyresort.com/the-mountain/mountain-conditions/snow-and-weather-report.aspx",
        "liftsUrl": "https://www.hiddenvalleyresort.com/the-mountain/mountain-conditions/lift-and-terrain-status.aspx",
        "statusNotice": {
          "sourceUrl": "https://www.hiddenvalleyresort.com/explore-the-resort/about-the-resort/hours-of-operation.aspx",
          "season": 2026,
          "preopeningPattern": "Winter\\s*26/27 hours of operation are coming soon",
          "note": "Winter 2026/27 operating announcement and hours pending."
        }
      },
      "cameras": {
        "provider": "html-embeds",
        "catalogUrl": "https://www.hiddenvalleyresort.com/the-mountain/mountain-conditions/mountain-cams.aspx",
        "fallbackUrl": "https://www.hiddenvalleyresort.com/the-mountain/mountain-conditions/mountain-cams.aspx"
      },
      "roads": {
        "provider": "link",
        "label": "511PA",
        "sourceLabel": "Open 511PA",
        "sourceUrl": "https://www.511pa.com/",
        "coverage": "Official statewide/province road reports. Resort access roads and parking may be maintained separately; choose the roads on your route."
      },
      "availability": {
        "snowReport": "connected",
        "cameras": "discoverable",
        "terrain": "official-map",
        "roadConditions": "official-link"
      },
      "seasonStatus": {
        "state": "unknown",
        "checkedAt": "2026-11-21T17:10:00Z",
        "validUntil": "2026-11-23T17:10:00Z",
        "sourceUrl": "https://www.onthesnow.com/epic-pass/projected-openings",
        "sourceLabel": "OnTheSnow · projected",
        "sourceUpdatedDate": null,
        "openingKind": "projected",
        "openingTba": false,
        "openingDate": "2026-12-12"
      }
    },
    "epic-pa-jack-frost": {
      "name": "Jack Frost",
      "coordinates": [
        41.109,
        -75.653
      ],
      "weather": {
        "provider": "noaa",
        "coordinates": [
          41.109,
          -75.653
        ],
        "timeZone": "America/New_York",
        "coordinateNote": "Approximate resort base area; weather grid may represent a nearby elevation."
      },
      "report": {
        "provider": "link",
        "sourceUrl": "https://www.jfbb.com/the-mountain/mountain-conditions/snow-and-weather-report.aspx",
        "coverageNote": "Official report groups sister mountains; individual mountain totals are not connected."
      },
      "cameras": {
        "provider": "html-embeds",
        "catalogUrl": "https://www.jfbb.com/the-mountain/mountain-conditions/mountain-cams.aspx",
        "fallbackUrl": "https://www.jfbb.com/the-mountain/mountain-conditions/mountain-cams.aspx"
      },
      "roads": {
        "provider": "link",
        "label": "511PA",
        "sourceLabel": "Open 511PA",
        "sourceUrl": "https://www.511pa.com/",
        "coverage": "Official statewide/province road reports. Resort access roads and parking may be maintained separately; choose the roads on your route."
      },
      "availability": {
        "snowReport": "official-link",
        "cameras": "discoverable",
        "terrain": "official-map",
        "roadConditions": "official-link"
      },
      "seasonStatus": {
        "state": "unknown",
        "checkedAt": "2026-11-21T17:10:00Z",
        "validUntil": "2026-11-23T17:10:00Z",
        "sourceUrl": "https://www.onthesnow.com/epic-pass/projected-openings",
        "sourceLabel": "OnTheSnow · projected",
        "sourceUpdatedDate": null,
        "openingKind": "projected",
        "openingTba": false,
        "openingDate": "2026-12-04"
      }
    },
    "epic-pa-big-boulder": {
      "name": "Big Boulder",
      "coordinates": [
        41.05,
        -75.601
      ],
      "weather": {
        "provider": "noaa",
        "coordinates": [
          41.05,
          -75.601
        ],
        "timeZone": "America/New_York",
        "coordinateNote": "Approximate resort base area; weather grid may represent a nearby elevation."
      },
      "report": {
        "provider": "link",
        "sourceUrl": "https://www.jfbb.com/the-mountain/mountain-conditions/snow-and-weather-report.aspx",
        "coverageNote": "Official report groups sister mountains; individual mountain totals are not connected."
      },
      "cameras": {
        "provider": "html-embeds",
        "catalogUrl": "https://www.jfbb.com/the-mountain/mountain-conditions/mountain-cams.aspx",
        "fallbackUrl": "https://www.jfbb.com/the-mountain/mountain-conditions/mountain-cams.aspx"
      },
      "roads": {
        "provider": "link",
        "label": "511PA",
        "sourceLabel": "Open 511PA",
        "sourceUrl": "https://www.511pa.com/",
        "coverage": "Official statewide/province road reports. Resort access roads and parking may be maintained separately; choose the roads on your route."
      },
      "availability": {
        "snowReport": "official-link",
        "cameras": "discoverable",
        "terrain": "official-map",
        "roadConditions": "official-link"
      },
      "seasonStatus": {
        "state": "unknown",
        "checkedAt": "2026-11-21T17:10:00Z",
        "validUntil": "2026-11-23T17:10:00Z",
        "sourceUrl": "https://www.onthesnow.com/epic-pass/projected-openings",
        "sourceLabel": "OnTheSnow · projected",
        "sourceUpdatedDate": null,
        "openingKind": "projected",
        "openingTba": false,
        "openingDate": "2026-12-12"
      }
    },
    "epic-pa-roundtop-mountain": {
      "name": "Roundtop Mountain",
      "coordinates": [
        40.109,
        -76.927
      ],
      "weather": {
        "provider": "noaa",
        "coordinates": [
          40.109,
          -76.927
        ],
        "timeZone": "America/New_York",
        "coordinateNote": "Approximate resort base area; weather grid may represent a nearby elevation."
      },
      "report": {
        "provider": "vail-page",
        "sourceUrl": "https://www.skiroundtop.com/the-mountain/mountain-conditions/snow-and-weather-report.aspx",
        "liftsUrl": "https://www.skiroundtop.com/the-mountain/mountain-conditions/lift-and-terrain-status.aspx"
      },
      "cameras": {
        "provider": "html-embeds",
        "catalogUrl": "https://www.skiroundtop.com/the-mountain/mountain-conditions/mountain-cams.aspx",
        "fallbackUrl": "https://www.skiroundtop.com/the-mountain/mountain-conditions/mountain-cams.aspx"
      },
      "roads": {
        "provider": "link",
        "label": "511PA",
        "sourceLabel": "Open 511PA",
        "sourceUrl": "https://www.511pa.com/",
        "coverage": "Official statewide/province road reports. Resort access roads and parking may be maintained separately; choose the roads on your route."
      },
      "availability": {
        "snowReport": "connected",
        "cameras": "discoverable",
        "terrain": "official-map",
        "roadConditions": "official-link"
      },
      "seasonStatus": {
        "state": "unknown",
        "checkedAt": "2026-11-21T17:10:00Z",
        "validUntil": "2026-11-23T17:10:00Z",
        "sourceUrl": "https://www.onthesnow.com/epic-pass/projected-openings",
        "sourceLabel": "OnTheSnow · projected",
        "sourceUpdatedDate": null,
        "openingKind": "projected",
        "openingTba": false,
        "openingDate": "2026-12-12"
      }
    },
    "epic-pa-whitetail-resort": {
      "name": "Whitetail Resort",
      "coordinates": [
        39.742,
        -77.934
      ],
      "weather": {
        "provider": "noaa",
        "coordinates": [
          39.742,
          -77.934
        ],
        "timeZone": "America/New_York",
        "coordinateNote": "Approximate resort base area; weather grid may represent a nearby elevation."
      },
      "report": {
        "provider": "vail-page",
        "sourceUrl": "https://www.skiwhitetail.com/the-mountain/mountain-conditions/snow-and-weather-report.aspx",
        "liftsUrl": "https://www.skiwhitetail.com/the-mountain/mountain-conditions/lift-and-terrain-status.aspx"
      },
      "cameras": {
        "provider": "html-embeds",
        "catalogUrl": "https://www.skiwhitetail.com/the-mountain/mountain-conditions/mountain-cams.aspx",
        "fallbackUrl": "https://www.skiwhitetail.com/the-mountain/mountain-conditions/mountain-cams.aspx"
      },
      "roads": {
        "provider": "link",
        "label": "511PA",
        "sourceLabel": "Open 511PA",
        "sourceUrl": "https://www.511pa.com/",
        "coverage": "Official statewide/province road reports. Resort access roads and parking may be maintained separately; choose the roads on your route."
      },
      "availability": {
        "snowReport": "connected",
        "cameras": "discoverable",
        "terrain": "official-map",
        "roadConditions": "official-link"
      },
      "seasonStatus": {
        "state": "unknown",
        "checkedAt": "2026-11-21T17:10:00Z",
        "validUntil": "2026-11-23T17:10:00Z",
        "sourceUrl": "https://www.onthesnow.com/epic-pass/projected-openings",
        "sourceLabel": "OnTheSnow · projected",
        "sourceUpdatedDate": null,
        "openingKind": "projected",
        "openingTba": false,
        "openingDate": "2026-12-12"
      }
    },
    "epic-bc-whistler-blackcomb": {
      "name": "Whistler Blackcomb",
      "coordinates": [
        50.116,
        -122.954
      ],
      "weather": {
        "provider": "eccc",
        "coordinates": [
          50.116,
          -122.954
        ],
        "timeZone": "America/Vancouver",
        "coordinateNote": "Approximate resort base area; weather grid may represent a nearby elevation.",
        "sourceUrl": "https://weather.gc.ca/"
      },
      "report": {
        "provider": "vail-page",
        "sourceUrl": "https://www.whistlerblackcomb.com/the-mountain/mountain-conditions/snow-and-weather-report.aspx",
        "liftsUrl": "https://www.whistlerblackcomb.com/the-mountain/mountain-conditions/terrain-and-lift-status.aspx",
        "reviewedHours": {
          "season": 2026,
          "checkedAt": "2026-12-01T04:43:04.252078+00:00",
          "validUntil": "2026-12-08T04:43:04.252087+00:00",
          "sourceUrl": "https://www.whistlerblackcomb.com/explore-the-resort/about-the-resort/hours-of-operation.aspx",
          "label": "Published ski schedule · 9 AM–3:30 PM base lifts through Jan 15; individual lift times vary"
        }
      },
      "cameras": {
        "provider": "html-embeds",
        "catalogUrl": "https://www.whistlerblackcomb.com/the-mountain/mountain-conditions/mountain-cams.aspx",
        "fallbackUrl": "https://www.whistlerblackcomb.com/the-mountain/mountain-conditions/mountain-cams.aspx"
      },
      "roads": {
        "provider": "link",
        "label": "DriveBC",
        "sourceLabel": "Open DriveBC",
        "sourceUrl": "https://www.drivebc.ca/",
        "coverage": "Official statewide/province road reports. Resort access roads and parking may be maintained separately; choose the roads on your route."
      },
      "availability": {
        "snowReport": "connected",
        "cameras": "discoverable",
        "terrain": "official-map",
        "roadConditions": "official-link"
      },
      "seasonStatus": {
        "state": "unknown",
        "checkedAt": "2026-11-21T17:10:00Z",
        "validUntil": "2026-11-23T17:10:00Z",
        "sourceUrl": "https://www.onthesnow.com/epic-pass/projected-openings",
        "sourceLabel": "OnTheSnow · projected",
        "sourceUpdatedDate": null,
        "openingKind": "projected",
        "openingTba": false,
        "openingDate": "2026-11-20"
      }
    },
    "epic-bc-fernie-alpine-resort": {
      "name": "Fernie Alpine Resort",
      "coordinates": [
        49.463,
        -115.087
      ],
      "weather": {
        "provider": "eccc",
        "coordinates": [
          49.463,
          -115.087
        ],
        "timeZone": "America/Vancouver",
        "coordinateNote": "Approximate resort base area; weather grid may represent a nearby elevation.",
        "sourceUrl": "https://weather.gc.ca/"
      },
      "report": {
        "provider": "rcr-json",
        "sourceUrl": "https://skifernie.com/conditions/snow-report/",
        "feedUrl": "https://skifernie.com/wp-content/themes/kallyas-child/reportData/snowReport.json",
        "feedName": "Fernie Alpine Resort",
        "liftsTotal": 10
      },
      "cameras": {
        "provider": "html-embeds",
        "catalogUrl": "https://skifernie.com/conditions/mountain-cam/",
        "fallbackUrl": "https://skifernie.com/conditions/mountain-cam/"
      },
      "roads": {
        "provider": "link",
        "label": "DriveBC",
        "sourceLabel": "Open DriveBC",
        "sourceUrl": "https://www.drivebc.ca/",
        "coverage": "Official statewide/province road reports. Resort access roads and parking may be maintained separately; choose the roads on your route."
      },
      "availability": {
        "snowReport": "official-link",
        "cameras": "discoverable",
        "terrain": "official-map",
        "roadConditions": "official-link"
      },
      "seasonStatus": {
        "state": "preseason",
        "checkedAt": "2026-11-21T16:00:00Z",
        "validUntil": "2026-11-23T16:00:00Z",
        "sourceUrl": "https://skifernie.com/conditions/snow-report/",
        "openingDate": "2026-12-04"
      }
    },
    "epic-bc-kicking-horse-mountain-resort": {
      "name": "Kicking Horse Mountain Resort",
      "coordinates": [
        51.298,
        -117.047
      ],
      "weather": {
        "provider": "eccc",
        "coordinates": [
          51.298,
          -117.047
        ],
        "timeZone": "America/Vancouver",
        "coordinateNote": "Approximate resort base area; weather grid may represent a nearby elevation.",
        "sourceUrl": "https://weather.gc.ca/"
      },
      "report": {
        "provider": "rcr-json",
        "sourceUrl": "https://kickinghorseresort.com/conditions/snow-report/",
        "feedUrl": "https://kickinghorseresort.com/wp-content/themes/kallyas-child/reportData/snowReport.json",
        "feedName": "Kicking Horse Mountain Resort",
        "liftsTotal": 5
      },
      "cameras": {
        "provider": "html-embeds",
        "catalogUrl": "https://kickinghorseresort.com/conditions/mountain-cam/",
        "fallbackUrl": "https://kickinghorseresort.com/conditions/mountain-cam/"
      },
      "roads": {
        "provider": "link",
        "label": "DriveBC",
        "sourceLabel": "Open DriveBC",
        "sourceUrl": "https://www.drivebc.ca/",
        "coverage": "Official statewide/province road reports. Resort access roads and parking may be maintained separately; choose the roads on your route."
      },
      "availability": {
        "snowReport": "official-link",
        "cameras": "discoverable",
        "terrain": "official-map",
        "roadConditions": "official-link"
      },
      "seasonStatus": {
        "state": "preseason",
        "checkedAt": "2026-11-21T16:00:00Z",
        "validUntil": "2026-11-23T16:00:00Z",
        "sourceUrl": "https://kickinghorseresort.com/conditions/snow-report/",
        "openingDate": "2026-12-11"
      }
    },
    "epic-bc-kimberley-alpine-resort": {
      "name": "Kimberley Alpine Resort",
      "coordinates": [
        49.689,
        -116.004
      ],
      "weather": {
        "provider": "eccc",
        "coordinates": [
          49.689,
          -116.004
        ],
        "timeZone": "America/Vancouver",
        "coordinateNote": "Approximate resort base area; weather grid may represent a nearby elevation.",
        "sourceUrl": "https://weather.gc.ca/"
      },
      "report": {
        "provider": "rcr-json",
        "sourceUrl": "https://skikimberley.com/conditions/snow-report/",
        "feedUrl": "https://skikimberley.com/wp-content/themes/kallyas-child/reportData/snowReport.json",
        "feedName": "Kimberley Alpine Resort",
        "liftsTotal": 5
      },
      "cameras": {
        "provider": "html-embeds",
        "catalogUrl": "https://skikimberley.com/conditions/mountain-cam/",
        "fallbackUrl": "https://skikimberley.com/conditions/mountain-cam/"
      },
      "roads": {
        "provider": "link",
        "label": "DriveBC",
        "sourceLabel": "Open DriveBC",
        "sourceUrl": "https://www.drivebc.ca/",
        "coverage": "Official statewide/province road reports. Resort access roads and parking may be maintained separately; choose the roads on your route."
      },
      "availability": {
        "snowReport": "official-link",
        "cameras": "discoverable",
        "terrain": "official-map",
        "roadConditions": "official-link"
      },
      "seasonStatus": {
        "state": "preseason",
        "checkedAt": "2026-11-21T16:00:00Z",
        "validUntil": "2026-11-23T16:00:00Z",
        "sourceUrl": "https://skikimberley.com/conditions/snow-report/",
        "openingDate": "2026-12-11"
      }
    },
    "epic-ab-nakiska-ski-area": {
      "name": "Nakiska Ski Area",
      "coordinates": [
        50.942,
        -115.151
      ],
      "weather": {
        "provider": "eccc",
        "coordinates": [
          50.942,
          -115.151
        ],
        "timeZone": "America/Edmonton",
        "coordinateNote": "Approximate resort base area; weather grid may represent a nearby elevation.",
        "sourceUrl": "https://weather.gc.ca/"
      },
      "report": {
        "provider": "rcr-json",
        "sourceUrl": "https://skinakiska.com/conditions/snow-report/",
        "feedUrl": "https://skinakiska.com/wp-content/themes/kallyas-child/reportData/snowReport.json",
        "feedName": "Nakiska Ski Area",
        "liftsTotal": 6,
        "reviewedHours": {
          "season": 2026,
          "checkedAt": "2026-12-01T04:43:04.252078+00:00",
          "validUntil": "2026-12-08T04:43:04.252087+00:00",
          "sourceUrl": "https://skinakiska.com/contact-us/",
          "label": "Published ski schedule · 9:30 AM–4:30 PM through Feb 7; individual lifts vary"
        }
      },
      "cameras": {
        "provider": "html-embeds",
        "catalogUrl": "https://skinakiska.com/conditions/mountain-cam/",
        "fallbackUrl": "https://skinakiska.com/conditions/mountain-cam/"
      },
      "roads": {
        "provider": "link",
        "label": "511 Alberta",
        "sourceLabel": "Open 511 Alberta",
        "sourceUrl": "https://511.alberta.ca/",
        "coverage": "Official statewide/province road reports. Resort access roads and parking may be maintained separately; choose the roads on your route."
      },
      "availability": {
        "snowReport": "official-link",
        "cameras": "discoverable",
        "terrain": "official-map",
        "roadConditions": "official-link"
      },
      "seasonStatus": {
        "state": "unknown",
        "checkedAt": "2026-11-21T17:10:00Z",
        "validUntil": "2026-11-23T17:10:00Z",
        "sourceUrl": "https://www.onthesnow.com/epic-pass/projected-openings",
        "sourceLabel": "OnTheSnow · projected",
        "sourceUpdatedDate": null,
        "openingKind": "projected",
        "openingTba": false,
        "openingDate": "2026-11-07"
      }
    },
    "epic-qc-mont-sainte-anne": {
      "name": "Mont-Sainte-Anne",
      "coordinates": [
        47.075,
        -70.907
      ],
      "weather": {
        "provider": "eccc",
        "coordinates": [
          47.075,
          -70.907
        ],
        "timeZone": "America/Toronto",
        "coordinateNote": "Approximate resort base area; weather grid may represent a nearby elevation.",
        "sourceUrl": "https://weather.gc.ca/"
      },
      "report": {
        "provider": "quebec-refresh",
        "sourceUrl": "https://mont-sainte-anne.com/en/alpine-skiing-snow-conditions/",
        "feedUrl": "https://mont-sainte-anne.com/refresh/refresh.php?lang=en",
        "statusNotice": {
          "sourceUrl": "https://mont-sainte-anne.com/mise-a-jour-travaux-a-la-montagne/",
          "season": 2026,
          "preopeningPattern": "accès à la montagne demeure strictement interdit jusqu.{0,100}ouverture officielle.{0,100}2026-2027",
          "note": "Mountain access prohibited until the official 2026/27 winter opening; date pending."
        }
      },
      "cameras": {
        "provider": "html-embeds",
        "catalogUrl": "https://mont-sainte-anne.com/en/alpine-skiing-webcams/",
        "fallbackUrl": "https://mont-sainte-anne.com/en/alpine-skiing-webcams/"
      },
      "roads": {
        "provider": "link",
        "label": "Québec 511",
        "sourceLabel": "Open Québec 511",
        "sourceUrl": "https://www.quebec511.info/",
        "coverage": "Official statewide/province road reports. Resort access roads and parking may be maintained separately; choose the roads on your route."
      },
      "availability": {
        "snowReport": "official-link",
        "cameras": "discoverable",
        "terrain": "official-map",
        "roadConditions": "official-link"
      },
      "seasonStatus": {
        "state": "preseason",
        "checkedAt": "2026-11-21T16:00:00Z",
        "validUntil": "2026-11-23T16:00:00Z",
        "sourceUrl": "https://mont-sainte-anne.com/en/alpine-skiing-snow-conditions/"
      }
    },
    "epic-qc-stoneham": {
      "name": "Stoneham",
      "coordinates": [
        47.027,
        -71.385
      ],
      "weather": {
        "provider": "eccc",
        "coordinates": [
          47.027,
          -71.385
        ],
        "timeZone": "America/Toronto",
        "coordinateNote": "Approximate resort base area; weather grid may represent a nearby elevation.",
        "sourceUrl": "https://weather.gc.ca/"
      },
      "report": {
        "provider": "quebec-refresh",
        "sourceUrl": "https://ski-stoneham.com/en/skiing-riding/snow-report/snow-conditions/",
        "feedUrl": "https://ski-stoneham.com/refresh/refresh.php?lang=en"
      },
      "cameras": {
        "provider": "html-embeds",
        "catalogUrl": "https://ski-stoneham.com/en/webcams/",
        "fallbackUrl": "https://ski-stoneham.com/en/webcams/"
      },
      "roads": {
        "provider": "link",
        "label": "Québec 511",
        "sourceLabel": "Open Québec 511",
        "sourceUrl": "https://www.quebec511.info/",
        "coverage": "Official statewide/province road reports. Resort access roads and parking may be maintained separately; choose the roads on your route."
      },
      "availability": {
        "snowReport": "official-link",
        "cameras": "discoverable",
        "terrain": "official-map",
        "roadConditions": "official-link"
      },
      "seasonStatus": {
        "state": "unknown",
        "checkedAt": "2026-11-21T17:10:00Z",
        "validUntil": "2026-11-23T17:10:00Z",
        "sourceUrl": "https://www.onthesnow.com/epic-pass/projected-openings",
        "sourceLabel": "OnTheSnow · projected",
        "sourceUpdatedDate": null,
        "openingKind": "projected",
        "openingTba": false,
        "openingDate": "2026-12-04"
      }
    },
    "custom-or-willamette-pass": {
      "name": "Willamette Pass",
      "coordinates": [
        43.6004,
        -122.0381
      ],
      "weather": {
        "provider": "noaa",
        "coordinates": [
          43.6004,
          -122.0381
        ],
        "endpoints": {
          "forecast": "https://api.weather.gov/gridpoints/PQR/116,12/forecast",
          "forecastGridData": "https://api.weather.gov/gridpoints/PQR/116,12"
        },
        "timeZone": "America/Los_Angeles"
      },
      "report": {
        "provider": "mcp-json",
        "sourceUrl": "https://www.willamettepass.ski/weather-conditions-webcams/",
        "feedUrl": "https://www.willamettepass.ski/wp-content/uploads/sites/13/m-json/weather.json",
        "timeZone": "America/Los_Angeles",
        "name": "Willamette Pass"
      },
      "cameras": {
        "provider": "html-embeds",
        "catalogUrl": "https://www.willamettepass.ski/weather-conditions-webcams/webcams/",
        "fallbackUrl": "https://www.willamettepass.ski/weather-conditions-webcams/webcams/",
        "cameras": [
          {
            "id": "sNVA6oC7vcM",
            "name": "Base Area",
            "provider": "youtube",
            "embedUrl": "https://www.youtube.com/embed/sNVA6oC7vcM",
            "sourceUrl": "https://www.willamettepass.ski/weather-conditions-webcams/webcams/"
          },
          {
            "id": "willamette-eagle",
            "name": "Eagle Peak Accelerator",
            "embedUrl": "https://camstreamer.com/embed/0olR6wKOETdtAXviNpWTJIRmKR1ecw65QkCTYyhe",
            "sourceUrl": "https://www.willamettepass.ski/weather-conditions-webcams/webcams/"
          }
        ]
      },
      "roads": {
        "provider": "link",
        "label": "ODOT TripCheck",
        "sourceLabel": "Open Willamette Pass road conditions",
        "sourceUrl": "https://tripcheck.com/Pages/Mountain-Passes/willamette-pass",
        "coverage": "Official OR 58 conditions and cameras at Willamette Pass."
      },
      "availability": {
        "terrain": "official-map"
      }
    }
  }
};
