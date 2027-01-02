// GENERATED FILE, do not edit. Regenerate with: npm run catalog -- <TiMini-Print checkout>
//
// Derived from TiMini-Print printer catalog data (timiniprint/data/*.json)
// https://github.com/Dejniel/TiMini-Print @ 361af97b7559fd7c8f77323b66ccd6a9388b6b44
// Copyright 2026 Daniel Banecki. Licensed under the Apache License, Version 2.0
// (see ./LICENSE.TiMini-Print and the repository NOTICE file).
// Modified for Printy: converted to TypeScript, fields renamed, name patterns translated
// to JavaScript regular expressions, profile details kept only for target families.

import type { CatalogModel } from "./types";

export const TIMINI_COMMIT = "361af97b7559fd7c8f77323b66ccd6a9388b6b44";

export const TARGET_FAMILIES = ["tiny","v5g","v5x","phomemo_esc","luck_normal","luck_normal_a4","niimbot"] as const;

export const ORIGINS: Readonly<Record<string, string>> = {
  "com.labelprinter.app": "XEasyLabel",
  "com.bes.print.insta": "InstaPrint",
  "com.bleem.liugm": "iBleem",
  "com.dingdang.newprint": "Luck Jingle",
  "com.frogtosea.tinyPrint": "Tiny Print",
  "com.fun.mxw": "Fun Print",
  "com.fyhd.toprint": "ToPrint",
  "com.gengcon.android.jccloudprinter": "NIIMBOT",
  "com.lailaixiong.funnyprint": "Funny Print",
  "com.project.aimotech.printmaster": "Print Master",
  "com.quyin.phomemo": "Phomemo",
  "com.sandu.JxPrinter": "Eleph-label",
  "com.xinye.snaptag": "Snap & Tag-efficient printing"
};

export const CATALOG_MODELS: readonly CatalogModel[] = [
  {
    "modelKey": "xeasylabel_hp6_c",
    "profileKey": "xeasylabel_hp6_c",
    "family": "yk_astra_p1",
    "variant": "xeasylabel_hp6_c",
    "originIds": [
      "com.labelprinter.app"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "exactNames": [
          "HP6-C"
        ]
      }
    ],
    "useSpp": true,
    "dpi": 203,
    "widthDots": 93,
    "canPrintLabel": true,
    "continuous": true
  },
  {
    "modelKey": "funprint_v5x",
    "profileKey": "v5x",
    "family": "v5x",
    "originIds": [
      "com.fun.mxw"
    ],
    "whitespaceMode": "remove",
    "detections": [
      {
        "exactNames": [
          "MXW01-1",
          "KERUI"
        ]
      },
      {
        "exactNames": [
          "BQ17"
        ],
        "manufacturerDataSuffixes": [
          "59"
        ],
        "manufacturerDataLengths": [
          5,
          7
        ]
      }
    ],
    "useSpp": false,
    "dpi": 203,
    "widthDots": 384,
    "canPrintLabel": true,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 123,
        "delayMs": 4
      },
      "imageEncoding": "v5x_dot",
      "postPrintFeedCount": 2,
      "paperPresets": [
        {
          "key": "plain_384r",
          "label": "Plain roll",
          "paperMode": "plain",
          "paperWidthPx": 384,
          "renderWidthPx": 384
        },
        {
          "key": "tag_384r",
          "label": "Tag",
          "paperMode": "tag",
          "paperWidthPx": 384,
          "renderWidthPx": 384
        }
      ]
    }
  },
  {
    "modelKey": "ibleem_v5x",
    "profileKey": "v5x",
    "family": "v5x",
    "originIds": [
      "com.bleem.liugm"
    ],
    "whitespaceMode": "remove",
    "detections": [
      {
        "exactNames": [
          "JK01"
        ]
      },
      {
        "exactNames": [
          "YT01",
          "YT02"
        ],
        "manufacturerDataSuffixes": [
          "59"
        ],
        "manufacturerDataLengths": [
          5,
          7
        ]
      }
    ],
    "useSpp": false,
    "dpi": 203,
    "widthDots": 384,
    "canPrintLabel": true,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 123,
        "delayMs": 4
      },
      "imageEncoding": "v5x_dot",
      "postPrintFeedCount": 2,
      "paperPresets": [
        {
          "key": "plain_384r",
          "label": "Plain roll",
          "paperMode": "plain",
          "paperWidthPx": 384,
          "renderWidthPx": 384
        },
        {
          "key": "tag_384r",
          "label": "Tag",
          "paperMode": "tag",
          "paperWidthPx": 384,
          "renderWidthPx": 384
        },
        {
          "key": "v5x_tag_40x20",
          "label": "40 × 20 mm gap label",
          "paperMode": "tag",
          "paperWidthPx": 384,
          "renderWidthPx": 320,
          "rasterWidthPx": 384,
          "renderHeightPx": 160,
          "rasterHeightPx": 160,
          "paperHeightPx": 160,
          "nominalWidthMm": 40,
          "nominalHeightMm": 20
        },
        {
          "key": "v5x_tag_50x15",
          "label": "50 × 15 mm gap label",
          "paperMode": "tag",
          "paperWidthPx": 384,
          "renderWidthPx": 384,
          "rasterWidthPx": 384,
          "renderHeightPx": 120,
          "rasterHeightPx": 120,
          "paperHeightPx": 120,
          "nominalWidthMm": 50,
          "nominalHeightMm": 15
        },
        {
          "key": "v5x_tag_50x70",
          "label": "50 × 70 mm gap label",
          "paperMode": "tag",
          "paperWidthPx": 384,
          "renderWidthPx": 384,
          "rasterWidthPx": 384,
          "renderHeightPx": 560,
          "rasterHeightPx": 560,
          "paperHeightPx": 560,
          "nominalWidthMm": 50,
          "nominalHeightMm": 70
        },
        {
          "key": "v5x_tag_50x30",
          "label": "50 × 30 mm gap label",
          "paperMode": "tag",
          "paperWidthPx": 384,
          "renderWidthPx": 384,
          "rasterWidthPx": 384,
          "renderHeightPx": 240,
          "rasterHeightPx": 240,
          "paperHeightPx": 240,
          "nominalWidthMm": 50,
          "nominalHeightMm": 30
        }
      ]
    }
  },
  {
    "modelKey": "funprint_v5x_gray_label",
    "profileKey": "v5x",
    "family": "v5x",
    "variant": "gray_label",
    "originIds": [
      "com.fun.mxw"
    ],
    "whitespaceMode": "remove",
    "detections": [
      {
        "exactNames": [
          "BH03"
        ]
      }
    ],
    "useSpp": false,
    "dpi": 203,
    "widthDots": 384,
    "canPrintLabel": true,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 123,
        "delayMs": 4
      },
      "imageEncoding": "v5x_dot",
      "postPrintFeedCount": 2,
      "paperPresets": [
        {
          "key": "plain_384r",
          "label": "Plain roll",
          "paperMode": "plain",
          "paperWidthPx": 384,
          "renderWidthPx": 384
        },
        {
          "key": "tag_384r",
          "label": "Tag",
          "paperMode": "tag",
          "paperWidthPx": 384,
          "renderWidthPx": 384
        },
        {
          "key": "v5x_label_v2_40x20",
          "label": "40 × 20 mm gap label",
          "paperMode": "tag",
          "paperWidthPx": 384,
          "renderWidthPx": 295,
          "leftPaddingPx": 48,
          "rasterWidthPx": 384,
          "renderHeightPx": 147,
          "rasterHeightPx": 147,
          "paperHeightPx": 160,
          "nominalWidthMm": 40,
          "nominalHeightMm": 20
        },
        {
          "key": "v5x_label_v2_50x15",
          "label": "50 × 15 mm gap label",
          "paperMode": "tag",
          "paperWidthPx": 384,
          "renderWidthPx": 376,
          "leftPaddingPx": 2,
          "rasterWidthPx": 384,
          "renderHeightPx": 112,
          "rasterHeightPx": 112,
          "paperHeightPx": 120,
          "nominalWidthMm": 50,
          "nominalHeightMm": 15
        },
        {
          "key": "v5x_label_v2_50x70",
          "label": "50 × 70 mm gap label",
          "paperMode": "tag",
          "paperWidthPx": 384,
          "renderWidthPx": 378,
          "leftPaddingPx": 3,
          "topPaddingPx": 6,
          "rasterWidthPx": 384,
          "renderHeightPx": 529,
          "rasterHeightPx": 535,
          "paperHeightPx": 560,
          "nominalWidthMm": 50,
          "nominalHeightMm": 70
        },
        {
          "key": "v5x_label_v2_50x30",
          "label": "50 × 30 mm gap label",
          "paperMode": "tag",
          "paperWidthPx": 384,
          "renderWidthPx": 374,
          "leftPaddingPx": -5,
          "topPaddingPx": 15,
          "rasterWidthPx": 384,
          "renderHeightPx": 224,
          "rasterHeightPx": 239,
          "paperHeightPx": 240,
          "nominalWidthMm": 50,
          "nominalHeightMm": 30
        }
      ]
    }
  },
  {
    "modelKey": "iprintit",
    "profileKey": "x5",
    "family": "tiny",
    "originIds": [
      "com.frogtosea.tinyPrint"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "prefixes": [
          "IprintIt",
          "DY01",
          "LP6"
        ]
      }
    ],
    "useSpp": false,
    "dpi": 200,
    "widthDots": 384,
    "canPrintLabel": true,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 123,
        "delayMs": 6
      },
      "imageEncoding": "tiny_rle",
      "postPrintFeedCount": 2,
      "paperPresets": [
        {
          "key": "default_384r",
          "label": "Default",
          "paperWidthPx": 384,
          "renderWidthPx": 384
        }
      ]
    }
  },
  {
    "modelKey": "pocket_printer",
    "profileKey": "d1",
    "family": "tiny",
    "originIds": [
      "com.frogtosea.tinyPrint"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "prefixes": [
          "Pocket Printer",
          "Luxorp.PX10",
          "EMX-040256",
          "SeznikEcho",
          "TCM690464",
          "UXPORTMIP",
          "DL_GE225",
          "ML-MP-01",
          "ROSSMANN",
          "0019B-C",
          "0019B-D",
          "DTR-R0",
          "GB03PL",
          "HT0125",
          "RT034h",
          "DT1-0",
          "SC03h",
          "SC04h",
          "X103h",
          "DY03",
          "X100",
          "X2h",
          "X5h",
          "X6h",
          "X7h",
          "XC9",
          "D1",
          "X18",
          "DT1-R",
          "TD-11308",
          "XC9-FL01",
          "P1",
          "P2"
        ]
      }
    ],
    "useSpp": true,
    "dpi": 200,
    "widthDots": 384,
    "canPrintLabel": true,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 180,
        "delayMs": 4
      },
      "imageEncoding": "tiny_rle",
      "postPrintFeedCount": 2,
      "paperPresets": [
        {
          "key": "default_384r",
          "label": "Default",
          "paperWidthPx": 384,
          "renderWidthPx": 384
        }
      ]
    }
  },
  {
    "modelKey": "ewtto_et_z0504",
    "profileKey": "x6h",
    "family": "tiny",
    "originIds": [
      "com.frogtosea.tinyPrint"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "prefixes": [
          "ewtto ET-Z0504",
          "IM.04",
          "X103H",
          "SC05",
          "X102",
          "X5HP",
          "X6HP",
          "P7H",
          "X2H",
          "X5H",
          "X6H",
          "X7H"
        ]
      }
    ],
    "useSpp": true,
    "dpi": 200,
    "widthDots": 384,
    "canPrintLabel": true,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 180,
        "delayMs": 4
      },
      "imageEncoding": "tiny_rle",
      "postPrintFeedCount": 2,
      "paperPresets": [
        {
          "key": "default_384r",
          "label": "Default",
          "paperWidthPx": 384,
          "renderWidthPx": 384
        }
      ]
    }
  },
  {
    "modelKey": "seznikneo",
    "profileKey": "cp01",
    "family": "tiny",
    "originIds": [
      "com.frogtosea.tinyPrint"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "prefixes": [
          "SeznikNeo",
          "RS9000",
          "XiaoWa",
          "JRX01",
          "QDX01",
          "wts07",
          "CP01",
          "DY49",
          "S5A",
          "P20 max",
          "S9A",
          "DY33A",
          "YMS-BT01",
          "WJ-HOT-PRT"
        ]
      }
    ],
    "useSpp": false,
    "dpi": 200,
    "widthDots": 384,
    "canPrintLabel": false,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 183,
        "delayMs": 4
      },
      "imageEncoding": "tiny_raw",
      "postPrintFeedCount": 2,
      "paperPresets": [
        {
          "key": "default_384r",
          "label": "Default",
          "paperWidthPx": 384,
          "renderWidthPx": 384
        }
      ]
    }
  },
  {
    "modelKey": "cmt_0510",
    "profileKey": "gb03",
    "family": "tiny",
    "originIds": [
      "com.frogtosea.tinyPrint"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "prefixes": [
          "CMT-0510",
          "SC03",
          "SC04",
          "GV-MA211"
        ]
      }
    ],
    "useSpp": false,
    "dpi": 200,
    "widthDots": 384,
    "canPrintLabel": true,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 83,
        "delayMs": 6
      },
      "imageEncoding": "tiny_rle",
      "postPrintFeedCount": 2,
      "paperPresets": [
        {
          "key": "default_384r",
          "label": "Default",
          "paperWidthPx": 384,
          "renderWidthPx": 384
        }
      ]
    }
  },
  {
    "modelKey": "dl_x2pro",
    "profileKey": "p5",
    "family": "tiny",
    "originIds": [
      "com.frogtosea.tinyPrint"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "prefixes": [
          "DL_X2Pro",
          "P5"
        ]
      }
    ],
    "useSpp": true,
    "dpi": 300,
    "widthDots": 576,
    "canPrintLabel": true,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 280,
        "delayMs": 4
      },
      "imageEncoding": "tiny_rle",
      "postPrintFeedCount": 2,
      "paperPresets": [
        {
          "key": "default_576r",
          "label": "Default",
          "paperWidthPx": 576,
          "renderWidthPx": 576
        }
      ]
    }
  },
  {
    "modelKey": "jxm800",
    "profileKey": "jxm800",
    "family": "tiny_prefixed",
    "variant": "esc_star_eight",
    "originIds": [
      "com.frogtosea.tinyPrint"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "prefixes": [
          "JXM800"
        ]
      }
    ],
    "useSpp": true,
    "dpi": 200,
    "widthDots": 1664,
    "canPrintLabel": false,
    "continuous": true
  },
  {
    "modelKey": "professional_printer",
    "profileKey": "professional_printer",
    "family": "tiny",
    "variant": "professional",
    "originIds": [
      "com.frogtosea.tinyPrint"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "prefixes": [
          "Professional Printer"
        ]
      }
    ],
    "useSpp": true,
    "dpi": 200,
    "widthDots": 1632,
    "canPrintLabel": false,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 512,
        "delayMs": 4
      },
      "imageEncoding": "tiny_rle",
      "postPrintFeedCount": 2,
      "paperPresets": [
        {
          "key": "plain_1600r_1632p_32pl",
          "label": "Plain roll",
          "paperMode": "plain",
          "paperWidthPx": 1632,
          "renderWidthPx": 1600,
          "leftPaddingPx": 32
        },
        {
          "key": "a4sheet_1600r_1632p_32pl",
          "label": "A4 sheet",
          "paperMode": "a4_sheet",
          "paperWidthPx": 1632,
          "renderWidthPx": 1600,
          "leftPaddingPx": 32
        }
      ]
    }
  },
  {
    "modelKey": "shipping_printer",
    "profileKey": "shipping_printer",
    "family": "tiny",
    "originIds": [
      "com.frogtosea.tinyPrint"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "prefixes": [
          "Shipping Printer"
        ]
      }
    ],
    "useSpp": true,
    "dpi": 200,
    "widthDots": 864,
    "canPrintLabel": true,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 180,
        "delayMs": 4
      },
      "imageEncoding": "tiny_rle",
      "postPrintFeedCount": 2,
      "paperPresets": [
        {
          "key": "default_864r",
          "label": "Default",
          "paperWidthPx": 864,
          "renderWidthPx": 864
        }
      ]
    }
  },
  {
    "modelKey": "mv_b530",
    "profileKey": "x9",
    "family": "tiny",
    "variant": "line_eight",
    "originIds": [
      "com.frogtosea.tinyPrint"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "prefixes": [
          "MV-B530",
          "GL-VS9",
          "QDID",
          "X9"
        ]
      }
    ],
    "useSpp": true,
    "dpi": 200,
    "widthDots": 1632,
    "canPrintLabel": false,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 512,
        "delayMs": 4
      },
      "imageEncoding": "tiny_rle",
      "postPrintFeedCount": 2,
      "paperPresets": [
        {
          "key": "plain_1600r_1632p_32pl",
          "label": "Plain roll",
          "paperMode": "plain",
          "paperWidthPx": 1632,
          "renderWidthPx": 1600,
          "leftPaddingPx": 32
        },
        {
          "key": "a4sheet_1600r_1632p_32pl_2460mh",
          "label": "A4 sheet",
          "paperMode": "a4_sheet",
          "paperWidthPx": 1632,
          "renderWidthPx": 1600,
          "leftPaddingPx": 32,
          "maxHeightPx": 2460
        }
      ]
    }
  },
  {
    "modelKey": "a41iii",
    "profileKey": "a41iii",
    "family": "tiny",
    "variant": "line_eight",
    "originIds": [
      "com.frogtosea.tinyPrint"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "prefixes": [
          "A41III"
        ]
      }
    ],
    "useSpp": true,
    "dpi": 300,
    "widthDots": 1664,
    "canPrintLabel": false,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 183,
        "delayMs": 4
      },
      "imageEncoding": "tiny_raw",
      "postPrintFeedCount": 2,
      "paperPresets": [
        {
          "key": "plain_1648r_1664p",
          "label": "Plain roll",
          "paperMode": "plain",
          "paperWidthPx": 1664,
          "renderWidthPx": 1648
        },
        {
          "key": "a4sheet_1648r_1664p",
          "label": "A4 sheet",
          "paperMode": "a4_sheet",
          "paperWidthPx": 1664,
          "renderWidthPx": 1648
        }
      ]
    }
  },
  {
    "modelKey": "gb02sh",
    "profileKey": "gb02sh",
    "family": "tiny",
    "originIds": [
      "com.frogtosea.tinyPrint"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "prefixes": [
          "GB02SH"
        ]
      }
    ],
    "useSpp": true,
    "dpi": 200,
    "widthDots": 384,
    "canPrintLabel": true,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 180,
        "delayMs": 4
      },
      "imageEncoding": "tiny_rle",
      "postPrintFeedCount": 2,
      "paperPresets": [
        {
          "key": "default_384r",
          "label": "Default",
          "paperWidthPx": 384,
          "renderWidthPx": 384
        }
      ]
    }
  },
  {
    "modelKey": "gb03ph",
    "profileKey": "gb03ph",
    "family": "tiny",
    "originIds": [
      "com.frogtosea.tinyPrint"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "prefixes": [
          "GB03PH",
          "GB03SH"
        ]
      }
    ],
    "useSpp": true,
    "dpi": 200,
    "widthDots": 384,
    "canPrintLabel": true,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 180,
        "delayMs": 4
      },
      "imageEncoding": "tiny_rle",
      "postPrintFeedCount": 2,
      "paperPresets": [
        {
          "key": "default_384r",
          "label": "Default",
          "paperWidthPx": 384,
          "renderWidthPx": 384
        }
      ]
    }
  },
  {
    "modelKey": "gb03sl",
    "profileKey": "gb03sl",
    "family": "tiny",
    "originIds": [
      "com.frogtosea.tinyPrint"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "prefixes": [
          "GB03SL"
        ]
      }
    ],
    "useSpp": true,
    "dpi": 200,
    "widthDots": 384,
    "canPrintLabel": true,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 180,
        "delayMs": 10
      },
      "imageEncoding": "tiny_rle",
      "postPrintFeedCount": 2,
      "paperPresets": [
        {
          "key": "default_384r",
          "label": "Default",
          "paperWidthPx": 384,
          "renderWidthPx": 384
        }
      ]
    }
  },
  {
    "modelKey": "zpa4z1",
    "profileKey": "zpa4z1",
    "family": "tiny",
    "variant": "line_eight",
    "originIds": [
      "com.frogtosea.tinyPrint"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "prefixes": [
          "ZPA4Z1"
        ]
      }
    ],
    "useSpp": true,
    "dpi": 200,
    "widthDots": 1664,
    "canPrintLabel": false,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 512,
        "delayMs": 4
      },
      "imageEncoding": "tiny_rle",
      "postPrintFeedCount": 2,
      "paperPresets": [
        {
          "key": "plain_1600r_1664p_64pl",
          "label": "Plain roll",
          "paperMode": "plain",
          "paperWidthPx": 1664,
          "renderWidthPx": 1600,
          "leftPaddingPx": 64
        },
        {
          "key": "a4sheet_1600r_1664p_64pl",
          "label": "A4 sheet",
          "paperMode": "a4_sheet",
          "paperWidthPx": 1664,
          "renderWidthPx": 1600,
          "leftPaddingPx": 64
        }
      ]
    }
  },
  {
    "modelKey": "pr89",
    "profileKey": "pr89",
    "family": "tiny",
    "variant": "line_eight",
    "originIds": [
      "com.frogtosea.tinyPrint"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "prefixes": [
          "ZP801",
          "XW006",
          "PR89",
          "X8-L",
          "X8-W"
        ]
      }
    ],
    "useSpp": true,
    "dpi": 200,
    "widthDots": 1632,
    "canPrintLabel": false,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 512,
        "delayMs": 4
      },
      "imageEncoding": "tiny_rle",
      "postPrintFeedCount": 2,
      "paperPresets": [
        {
          "key": "plain_1600r_1632p_32pl",
          "label": "Plain roll",
          "paperMode": "plain",
          "paperWidthPx": 1632,
          "renderWidthPx": 1600,
          "leftPaddingPx": 32
        },
        {
          "key": "a4sheet_1600r_1632p_32pl",
          "label": "A4 sheet",
          "paperMode": "a4_sheet",
          "paperWidthPx": 1632,
          "renderWidthPx": 1600,
          "leftPaddingPx": 32
        }
      ]
    }
  },
  {
    "modelKey": "a41ii",
    "profileKey": "a200",
    "family": "tiny",
    "variant": "line_eight",
    "originIds": [
      "com.frogtosea.tinyPrint"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "prefixes": [
          "A41II",
          "A42II",
          "A200"
        ]
      }
    ],
    "useSpp": true,
    "dpi": 200,
    "widthDots": 1664,
    "canPrintLabel": false,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 183,
        "delayMs": 4
      },
      "imageEncoding": "tiny_raw",
      "postPrintFeedCount": 2,
      "paperPresets": [
        {
          "key": "plain_1648r_1664p",
          "label": "Plain roll",
          "paperMode": "plain",
          "paperWidthPx": 1664,
          "renderWidthPx": 1648
        },
        {
          "key": "a4sheet_1648r_1664p",
          "label": "A4 sheet",
          "paperMode": "a4_sheet",
          "paperWidthPx": 1664,
          "renderWidthPx": 1648
        }
      ]
    }
  },
  {
    "modelKey": "a4300",
    "profileKey": "a4300",
    "family": "tiny",
    "variant": "line_eight",
    "originIds": [
      "com.frogtosea.tinyPrint"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "prefixes": [
          "A4300"
        ]
      }
    ],
    "useSpp": true,
    "dpi": 300,
    "widthDots": 2496,
    "canPrintLabel": false,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 512,
        "delayMs": 2
      },
      "imageEncoding": "tiny_rle",
      "postPrintFeedCount": 2,
      "paperPresets": [
        {
          "key": "plain_2400r_2496p",
          "label": "Plain roll",
          "paperMode": "plain",
          "paperWidthPx": 2496,
          "renderWidthPx": 2400
        },
        {
          "key": "a4sheet_2400r_2496p",
          "label": "A4 sheet",
          "paperMode": "a4_sheet",
          "paperWidthPx": 2496,
          "renderWidthPx": 2400
        }
      ]
    }
  },
  {
    "modelKey": "label_printer",
    "profileKey": "label_printer",
    "family": "tiny",
    "originIds": [
      "com.frogtosea.tinyPrint"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "prefixes": [
          "Label Printer"
        ]
      }
    ],
    "useSpp": true,
    "dpi": 200,
    "widthDots": 96,
    "canPrintLabel": true,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 180,
        "delayMs": 4
      },
      "imageEncoding": "tiny_raw",
      "postPrintFeedCount": 2,
      "paperPresets": [
        {
          "key": "default_90r_96p",
          "label": "Default",
          "paperWidthPx": 96,
          "renderWidthPx": 90
        }
      ]
    }
  },
  {
    "modelKey": "mini_printer",
    "profileKey": "mini_printer",
    "family": "tiny",
    "originIds": [
      "com.frogtosea.tinyPrint"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "prefixes": [
          "Mini Printer"
        ]
      }
    ],
    "useSpp": true,
    "dpi": 200,
    "widthDots": 384,
    "canPrintLabel": true,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 180,
        "delayMs": 4
      },
      "imageEncoding": "tiny_rle",
      "postPrintFeedCount": 2,
      "paperPresets": [
        {
          "key": "default_384r",
          "label": "Default",
          "paperWidthPx": 384,
          "renderWidthPx": 384
        }
      ]
    }
  },
  {
    "modelKey": "dl_x2",
    "profileKey": "dl_x2",
    "family": "tiny",
    "originIds": [
      "com.frogtosea.tinyPrint"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "prefixes": [
          "DL_X2"
        ]
      }
    ],
    "useSpp": true,
    "dpi": 200,
    "widthDots": 384,
    "canPrintLabel": true,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 180,
        "delayMs": 4
      },
      "imageEncoding": "tiny_rle",
      "postPrintFeedCount": 2,
      "paperPresets": [
        {
          "key": "default_384r",
          "label": "Default",
          "paperWidthPx": 384,
          "renderWidthPx": 384
        }
      ]
    }
  },
  {
    "modelKey": "dl_x7",
    "profileKey": "dl_x7",
    "family": "tiny",
    "originIds": [
      "com.frogtosea.tinyPrint"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "prefixes": [
          "DL_X7"
        ]
      }
    ],
    "useSpp": true,
    "dpi": 200,
    "widthDots": 864,
    "canPrintLabel": true,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 512,
        "delayMs": 4
      },
      "imageEncoding": "tiny_rle",
      "postPrintFeedCount": 2,
      "paperPresets": [
        {
          "key": "default_864r",
          "label": "Default",
          "paperWidthPx": 864,
          "renderWidthPx": 864
        }
      ]
    }
  },
  {
    "modelKey": "dl_x7pro",
    "profileKey": "dl_x7pro",
    "family": "tiny",
    "originIds": [
      "com.frogtosea.tinyPrint"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "prefixes": [
          "DL_X7Pro"
        ]
      }
    ],
    "useSpp": true,
    "dpi": 300,
    "widthDots": 1280,
    "canPrintLabel": true,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 512,
        "delayMs": 4
      },
      "imageEncoding": "tiny_rle",
      "postPrintFeedCount": 2,
      "paperPresets": [
        {
          "key": "default_1280r",
          "label": "Default",
          "paperWidthPx": 1280,
          "renderWidthPx": 1280
        }
      ]
    }
  },
  {
    "modelKey": "lgm01",
    "profileKey": "x7hp",
    "family": "tiny",
    "originIds": [
      "com.frogtosea.tinyPrint"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "prefixes": [
          "LGM01",
          "X7HP"
        ]
      }
    ],
    "useSpp": true,
    "dpi": 200,
    "widthDots": 384,
    "canPrintLabel": true,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 180,
        "delayMs": 4
      },
      "imageEncoding": "tiny_rle",
      "postPrintFeedCount": 2,
      "paperPresets": [
        {
          "key": "default_384r",
          "label": "Default",
          "paperWidthPx": 384,
          "renderWidthPx": 384
        }
      ]
    }
  },
  {
    "modelKey": "mpa81",
    "profileKey": "mpa81",
    "family": "tiny",
    "variant": "line_eight",
    "originIds": [
      "com.frogtosea.tinyPrint"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "prefixes": [
          "MPA81"
        ]
      }
    ],
    "useSpp": true,
    "dpi": 200,
    "widthDots": 1632,
    "canPrintLabel": false,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 512,
        "delayMs": 2
      },
      "imageEncoding": "tiny_rle",
      "postPrintFeedCount": 2,
      "paperPresets": [
        {
          "key": "plain_1600r_1632p_32pl",
          "label": "Plain roll",
          "paperMode": "plain",
          "paperWidthPx": 1632,
          "renderWidthPx": 1600,
          "leftPaddingPx": 32
        },
        {
          "key": "a4sheet_1600r_1632p_32pl",
          "label": "A4 sheet",
          "paperMode": "a4_sheet",
          "paperWidthPx": 1632,
          "renderWidthPx": 1600,
          "leftPaddingPx": 32
        }
      ]
    }
  },
  {
    "modelKey": "pr893",
    "profileKey": "pr893",
    "family": "tiny",
    "variant": "line_eight",
    "originIds": [
      "com.frogtosea.tinyPrint"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "prefixes": [
          "PR893",
          "XW007"
        ]
      }
    ],
    "useSpp": true,
    "dpi": 300,
    "widthDots": 2448,
    "canPrintLabel": false,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 512,
        "delayMs": 4
      },
      "imageEncoding": "tiny_rle",
      "postPrintFeedCount": 2,
      "paperPresets": [
        {
          "key": "plain_2400r_2448p_48pl",
          "label": "Plain roll",
          "paperMode": "plain",
          "paperWidthPx": 2448,
          "renderWidthPx": 2400,
          "leftPaddingPx": 48
        },
        {
          "key": "a4sheet_2400r_2448p_48pl",
          "label": "A4 sheet",
          "paperMode": "a4_sheet",
          "paperWidthPx": 2448,
          "renderWidthPx": 2400,
          "leftPaddingPx": 48
        }
      ]
    }
  },
  {
    "modelKey": "pt001",
    "profileKey": "pt001",
    "family": "tiny",
    "originIds": [
      "com.frogtosea.tinyPrint"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "prefixes": [
          "PT001"
        ]
      }
    ],
    "useSpp": true,
    "dpi": 200,
    "widthDots": 384,
    "canPrintLabel": true,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 180,
        "delayMs": 4
      },
      "imageEncoding": "tiny_rle",
      "postPrintFeedCount": 2,
      "paperPresets": [
        {
          "key": "default_384r",
          "label": "Default",
          "paperWidthPx": 384,
          "renderWidthPx": 384
        }
      ]
    }
  },
  {
    "modelKey": "sc03h",
    "profileKey": "fc02",
    "family": "tiny",
    "originIds": [
      "com.frogtosea.tinyPrint"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "prefixes": [
          "SC03H",
          "FC02"
        ]
      }
    ],
    "useSpp": true,
    "dpi": 200,
    "widthDots": 384,
    "canPrintLabel": true,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 180,
        "delayMs": 4
      },
      "imageEncoding": "tiny_rle",
      "postPrintFeedCount": 2,
      "paperPresets": [
        {
          "key": "default_384r",
          "label": "Default",
          "paperWidthPx": 384,
          "renderWidthPx": 384
        }
      ]
    }
  },
  {
    "modelKey": "x101h_2",
    "profileKey": "x101h",
    "family": "tiny",
    "originIds": [
      "com.frogtosea.tinyPrint"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "prefixes": [
          "X101H"
        ]
      }
    ],
    "useSpp": true,
    "dpi": 200,
    "widthDots": 384,
    "canPrintLabel": true,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 180,
        "delayMs": 10
      },
      "imageEncoding": "tiny_rle",
      "postPrintFeedCount": 2,
      "paperPresets": [
        {
          "key": "default_384r",
          "label": "Default",
          "paperWidthPx": 384,
          "renderWidthPx": 384
        }
      ]
    }
  },
  {
    "modelKey": "ytb01",
    "profileKey": "ytb01",
    "family": "v5c",
    "originIds": [
      "com.fun.mxw",
      "com.bleem.liugm"
    ],
    "whitespaceMode": "remove",
    "detections": [
      {
        "exactNames": [
          "YTB01"
        ]
      }
    ],
    "useSpp": false,
    "dpi": 200,
    "widthDots": 384,
    "canPrintLabel": false,
    "continuous": true
  },
  {
    "modelKey": "zp802",
    "profileKey": "zp802",
    "family": "tiny",
    "variant": "line_eight",
    "originIds": [
      "com.frogtosea.tinyPrint"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "prefixes": [
          "ZP802"
        ]
      }
    ],
    "useSpp": true,
    "dpi": 300,
    "widthDots": 2496,
    "canPrintLabel": false,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 512,
        "delayMs": 4
      },
      "imageEncoding": "tiny_rle",
      "postPrintFeedCount": 2,
      "paperPresets": [
        {
          "key": "plain_2400r_2496p",
          "label": "Plain roll",
          "paperMode": "plain",
          "paperWidthPx": 2496,
          "renderWidthPx": 2400
        },
        {
          "key": "a4sheet_2400r_2496p",
          "label": "A4 sheet",
          "paperMode": "a4_sheet",
          "paperWidthPx": 2496,
          "renderWidthPx": 2400
        }
      ]
    }
  },
  {
    "modelKey": "15p3",
    "profileKey": "15p3",
    "family": "tiny",
    "originIds": [
      "com.frogtosea.tinyPrint"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "prefixes": [
          "15P3",
          "YK06"
        ]
      }
    ],
    "useSpp": true,
    "dpi": 200,
    "widthDots": 96,
    "canPrintLabel": true,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 180,
        "delayMs": 4
      },
      "imageEncoding": "tiny_rle",
      "postPrintFeedCount": 2,
      "paperPresets": [
        {
          "key": "default_90r_96p",
          "label": "Default",
          "paperWidthPx": 96,
          "renderWidthPx": 90
        }
      ]
    }
  },
  {
    "modelKey": "wq02",
    "profileKey": "wq02",
    "family": "tiny",
    "originIds": [
      "com.frogtosea.tinyPrint"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "prefixes": [
          "WQ02"
        ]
      }
    ],
    "useSpp": true,
    "dpi": 200,
    "widthDots": 96,
    "canPrintLabel": true,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 180,
        "delayMs": 4
      },
      "imageEncoding": "tiny_raw",
      "postPrintFeedCount": 2,
      "paperPresets": [
        {
          "key": "default_90r_96p",
          "label": "Default",
          "paperWidthPx": 96,
          "renderWidthPx": 90
        }
      ]
    }
  },
  {
    "modelKey": "l1_u2",
    "profileKey": "l1_u2",
    "family": "tiny",
    "originIds": [
      "com.frogtosea.tinyPrint"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "prefixes": [
          "L1",
          "U2"
        ]
      }
    ],
    "useSpp": true,
    "dpi": 200,
    "widthDots": 96,
    "canPrintLabel": true,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 180,
        "delayMs": 4
      },
      "imageEncoding": "tiny_rle",
      "postPrintFeedCount": 2,
      "paperPresets": [
        {
          "key": "default_90r_96p",
          "label": "Default",
          "paperWidthPx": 96,
          "renderWidthPx": 90
        }
      ]
    }
  },
  {
    "modelKey": "58p5",
    "profileKey": "58p5",
    "family": "tiny",
    "originIds": [
      "com.frogtosea.tinyPrint"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "prefixes": [
          "58P5",
          "WL01"
        ]
      }
    ],
    "useSpp": false,
    "dpi": 200,
    "widthDots": 384,
    "canPrintLabel": false,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 123,
        "delayMs": 6
      },
      "imageEncoding": "tiny_rle",
      "postPrintFeedCount": 2,
      "paperPresets": [
        {
          "key": "default_384r",
          "label": "Default",
          "paperWidthPx": 384,
          "renderWidthPx": 384
        }
      ]
    }
  },
  {
    "modelKey": "ai01",
    "profileKey": "ai01",
    "family": "v5x",
    "originIds": [
      "com.fun.mxw",
      "com.bleem.liugm"
    ],
    "whitespaceMode": "remove",
    "detections": [
      {
        "exactNames": [
          "AI01"
        ]
      }
    ],
    "useSpp": false,
    "dpi": 200,
    "widthDots": 384,
    "canPrintLabel": false,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 180,
        "delayMs": 5
      },
      "imageEncoding": "v5x_dot",
      "postPrintFeedCount": 2,
      "bleMtuRequest": 23,
      "paperPresets": [
        {
          "key": "plain_384r",
          "label": "Plain roll",
          "paperMode": "plain",
          "paperWidthPx": 384,
          "renderWidthPx": 384
        }
      ]
    }
  },
  {
    "modelKey": "an01",
    "profileKey": "an01",
    "family": "tiny",
    "originIds": [
      "com.frogtosea.tinyPrint"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "prefixes": [
          "AN01"
        ]
      }
    ],
    "useSpp": false,
    "dpi": 200,
    "widthDots": 384,
    "canPrintLabel": false,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 103,
        "delayMs": 4
      },
      "imageEncoding": "tiny_rle",
      "postPrintFeedCount": 2,
      "paperPresets": [
        {
          "key": "default_384r",
          "label": "Default",
          "paperWidthPx": 384,
          "renderWidthPx": 384
        }
      ]
    }
  },
  {
    "modelKey": "d100",
    "profileKey": "d100",
    "family": "tiny",
    "originIds": [
      "com.frogtosea.tinyPrint"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "prefixes": [
          "D100"
        ]
      }
    ],
    "useSpp": true,
    "dpi": 200,
    "widthDots": 864,
    "canPrintLabel": true,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 180,
        "delayMs": 4
      },
      "imageEncoding": "tiny_rle",
      "postPrintFeedCount": 2,
      "paperPresets": [
        {
          "key": "default_864r",
          "label": "Default",
          "paperWidthPx": 864,
          "renderWidthPx": 864
        }
      ]
    }
  },
  {
    "modelKey": "fl01",
    "profileKey": "fl01",
    "family": "tiny",
    "originIds": [
      "com.frogtosea.tinyPrint"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "prefixes": [
          "FL01",
          "KF-5"
        ]
      }
    ],
    "useSpp": true,
    "dpi": 200,
    "widthDots": 384,
    "canPrintLabel": true,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 183,
        "delayMs": 4
      },
      "imageEncoding": "tiny_raw",
      "postPrintFeedCount": 2,
      "paperPresets": [
        {
          "key": "default_384r",
          "label": "Default",
          "paperWidthPx": 384,
          "renderWidthPx": 384
        }
      ]
    }
  },
  {
    "modelKey": "gb01",
    "profileKey": "gb01",
    "family": "tiny",
    "originIds": [
      "com.frogtosea.tinyPrint"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "prefixes": [
          "GB01"
        ]
      }
    ],
    "useSpp": false,
    "dpi": 200,
    "widthDots": 384,
    "canPrintLabel": false,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 63,
        "delayMs": 6
      },
      "imageEncoding": "tiny_raw",
      "postPrintFeedCount": 2,
      "paperPresets": [
        {
          "key": "default_384r",
          "label": "Default",
          "paperWidthPx": 384,
          "renderWidthPx": 384
        }
      ]
    }
  },
  {
    "modelKey": "gb02",
    "profileKey": "gb02",
    "family": "tiny",
    "originIds": [
      "com.frogtosea.tinyPrint"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "prefixes": [
          "GB02"
        ]
      }
    ],
    "useSpp": false,
    "dpi": 200,
    "widthDots": 384,
    "canPrintLabel": false,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 83,
        "delayMs": 6
      },
      "imageEncoding": "tiny_raw",
      "postPrintFeedCount": 2,
      "paperPresets": [
        {
          "key": "default_384r",
          "label": "Default",
          "paperWidthPx": 384,
          "renderWidthPx": 384
        }
      ]
    }
  },
  {
    "modelKey": "gb03",
    "profileKey": "gb03_2",
    "family": "tiny",
    "originIds": [
      "com.frogtosea.tinyPrint"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "prefixes": [
          "GB03",
          "GB06"
        ]
      }
    ],
    "useSpp": false,
    "dpi": 200,
    "widthDots": 384,
    "canPrintLabel": true,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 83,
        "delayMs": 6
      },
      "imageEncoding": "tiny_rle",
      "postPrintFeedCount": 2,
      "paperPresets": [
        {
          "key": "default_384r",
          "label": "Default",
          "paperWidthPx": 384,
          "renderWidthPx": 384
        }
      ]
    }
  },
  {
    "modelKey": "gb04",
    "profileKey": "gb04",
    "family": "tiny",
    "originIds": [
      "com.frogtosea.tinyPrint"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "prefixes": [
          "GB04"
        ]
      }
    ],
    "useSpp": false,
    "dpi": 200,
    "widthDots": 384,
    "canPrintLabel": false,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 83,
        "delayMs": 6
      },
      "imageEncoding": "tiny_raw",
      "postPrintFeedCount": 2,
      "paperPresets": [
        {
          "key": "default_384r",
          "label": "Default",
          "paperWidthPx": 384,
          "renderWidthPx": 384
        }
      ]
    }
  },
  {
    "modelKey": "gb05",
    "profileKey": "gb05",
    "family": "tiny",
    "originIds": [
      "com.frogtosea.tinyPrint"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "prefixes": [
          "GB05"
        ]
      }
    ],
    "useSpp": false,
    "dpi": 200,
    "widthDots": 384,
    "canPrintLabel": false,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 123,
        "delayMs": 6
      },
      "imageEncoding": "tiny_rle",
      "postPrintFeedCount": 2,
      "paperPresets": [
        {
          "key": "default_384r",
          "label": "Default",
          "paperWidthPx": 384,
          "renderWidthPx": 384
        }
      ]
    }
  },
  {
    "modelKey": "gt01",
    "profileKey": "gt01",
    "family": "tiny",
    "originIds": [
      "com.frogtosea.tinyPrint"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "prefixes": [
          "GT01",
          "GT03"
        ]
      }
    ],
    "useSpp": false,
    "dpi": 200,
    "widthDots": 384,
    "canPrintLabel": false,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 123,
        "delayMs": 4
      },
      "imageEncoding": "tiny_rle",
      "postPrintFeedCount": 2,
      "paperPresets": [
        {
          "key": "default_384r",
          "label": "Default",
          "paperWidthPx": 384,
          "renderWidthPx": 384
        }
      ]
    }
  },
  {
    "modelKey": "gt02",
    "profileKey": "gt02",
    "family": "tiny",
    "originIds": [
      "com.frogtosea.tinyPrint"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "prefixes": [
          "GT02"
        ]
      }
    ],
    "useSpp": false,
    "dpi": 200,
    "widthDots": 384,
    "canPrintLabel": true,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 123,
        "delayMs": 4
      },
      "imageEncoding": "tiny_rle",
      "postPrintFeedCount": 2,
      "paperPresets": [
        {
          "key": "default_384r",
          "label": "Default",
          "paperWidthPx": 384,
          "renderWidthPx": 384
        }
      ]
    }
  },
  {
    "modelKey": "gt04",
    "profileKey": "gt04",
    "family": "tiny",
    "originIds": [
      "com.frogtosea.tinyPrint"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "prefixes": [
          "GT04"
        ]
      }
    ],
    "useSpp": false,
    "dpi": 200,
    "widthDots": 384,
    "canPrintLabel": false,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 123,
        "delayMs": 4
      },
      "imageEncoding": "tiny_rle",
      "postPrintFeedCount": 2,
      "paperPresets": [
        {
          "key": "default_384r",
          "label": "Default",
          "paperWidthPx": 384,
          "renderWidthPx": 384
        }
      ]
    }
  },
  {
    "modelKey": "gt08",
    "profileKey": "gt08",
    "family": "tiny",
    "variant": "line_eight",
    "originIds": [
      "com.frogtosea.tinyPrint"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "prefixes": [
          "GT08",
          "GW08",
          "XW005"
        ]
      }
    ],
    "useSpp": true,
    "dpi": 200,
    "widthDots": 1728,
    "canPrintLabel": false,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 512,
        "delayMs": 4
      },
      "imageEncoding": "tiny_rle",
      "postPrintFeedCount": 2,
      "paperPresets": [
        {
          "key": "plain_1600r_1728p",
          "label": "Plain roll",
          "paperMode": "plain",
          "paperWidthPx": 1728,
          "renderWidthPx": 1600
        },
        {
          "key": "a4sheet_1600r_1728p",
          "label": "A4 sheet",
          "paperMode": "a4_sheet",
          "paperWidthPx": 1728,
          "renderWidthPx": 1600
        }
      ]
    }
  },
  {
    "modelKey": "pr88",
    "profileKey": "pr88",
    "family": "tiny",
    "variant": "line_eight",
    "originIds": [
      "com.frogtosea.tinyPrint"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "prefixes": [
          "PR88"
        ]
      }
    ],
    "useSpp": true,
    "dpi": 200,
    "widthDots": 1664,
    "canPrintLabel": false,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 512,
        "delayMs": 4
      },
      "imageEncoding": "tiny_rle",
      "postPrintFeedCount": 2,
      "paperPresets": [
        {
          "key": "plain_1600r_1664p_64pl",
          "label": "Plain roll",
          "paperMode": "plain",
          "paperWidthPx": 1664,
          "renderWidthPx": 1600,
          "leftPaddingPx": 64
        },
        {
          "key": "a4sheet_1600r_1664p_64pl",
          "label": "A4 sheet",
          "paperMode": "a4_sheet",
          "paperWidthPx": 1664,
          "renderWidthPx": 1600,
          "leftPaddingPx": 64
        }
      ]
    }
  },
  {
    "modelKey": "gt09",
    "profileKey": "gt09",
    "family": "tiny",
    "variant": "line_eight",
    "originIds": [
      "com.frogtosea.tinyPrint"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "prefixes": [
          "GT09",
          "GT10"
        ]
      }
    ],
    "useSpp": true,
    "dpi": 200,
    "widthDots": 1664,
    "canPrintLabel": false,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 383,
        "delayMs": 4
      },
      "imageEncoding": "tiny_raw",
      "postPrintFeedCount": 2,
      "paperPresets": [
        {
          "key": "plain_1600r_1664p_64pl",
          "label": "Plain roll",
          "paperMode": "plain",
          "paperWidthPx": 1664,
          "renderWidthPx": 1600,
          "leftPaddingPx": 64
        },
        {
          "key": "a4sheet_1600r_1664p_64pl",
          "label": "A4 sheet",
          "paperMode": "a4_sheet",
          "paperWidthPx": 1664,
          "renderWidthPx": 1600,
          "leftPaddingPx": 64
        }
      ]
    }
  },
  {
    "modelKey": "gw09",
    "profileKey": "gw09",
    "family": "tiny",
    "variant": "line_eight",
    "originIds": [
      "com.frogtosea.tinyPrint"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "prefixes": [
          "GW09"
        ]
      }
    ],
    "useSpp": true,
    "dpi": 200,
    "widthDots": 1728,
    "canPrintLabel": false,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 512,
        "delayMs": 4
      },
      "imageEncoding": "tiny_rle",
      "postPrintFeedCount": 2,
      "paperPresets": [
        {
          "key": "plain_1600r_1728p",
          "label": "Plain roll",
          "paperMode": "plain",
          "paperWidthPx": 1728,
          "renderWidthPx": 1600
        },
        {
          "key": "a4sheet_1600r_1728p",
          "label": "A4 sheet",
          "paperMode": "a4_sheet",
          "paperWidthPx": 1728,
          "renderWidthPx": 1600
        }
      ]
    }
  },
  {
    "modelKey": "jx001",
    "profileKey": "jx001",
    "family": "tiny",
    "originIds": [
      "com.frogtosea.tinyPrint"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "prefixes": [
          "JX001",
          "JX002",
          "JX003",
          "JX004",
          "JX005",
          "JX006"
        ]
      }
    ],
    "useSpp": false,
    "dpi": 200,
    "widthDots": 384,
    "canPrintLabel": false,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 180,
        "delayMs": 3
      },
      "imageEncoding": "tiny_rle",
      "postPrintFeedCount": 2,
      "bleMtuRequest": 23,
      "paperPresets": [
        {
          "key": "default_384r",
          "label": "Default",
          "paperWidthPx": 384,
          "renderWidthPx": 384
        }
      ]
    }
  },
  {
    "modelKey": "lt01",
    "profileKey": "lt01",
    "family": "tiny",
    "originIds": [
      "com.frogtosea.tinyPrint"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "prefixes": [
          "LT01"
        ]
      }
    ],
    "useSpp": false,
    "dpi": 200,
    "widthDots": 384,
    "canPrintLabel": true,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 83,
        "delayMs": 6
      },
      "imageEncoding": "tiny_rle",
      "postPrintFeedCount": 2,
      "paperPresets": [
        {
          "key": "default_384r",
          "label": "Default",
          "paperWidthPx": 384,
          "renderWidthPx": 384
        }
      ]
    }
  },
  {
    "modelKey": "ly01",
    "profileKey": "ly01",
    "family": "tiny",
    "originIds": [
      "com.frogtosea.tinyPrint"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "prefixes": [
          "LY01"
        ]
      }
    ],
    "useSpp": false,
    "dpi": 200,
    "widthDots": 384,
    "canPrintLabel": false,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 180,
        "delayMs": 4
      },
      "imageEncoding": "tiny_rle",
      "postPrintFeedCount": 2,
      "bleMtuRequest": 23,
      "paperPresets": [
        {
          "key": "default_384r",
          "label": "Default",
          "paperWidthPx": 384,
          "renderWidthPx": 384
        }
      ]
    }
  },
  {
    "modelKey": "ly02",
    "profileKey": "ly02",
    "family": "tiny",
    "originIds": [
      "com.frogtosea.tinyPrint"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "prefixes": [
          "LY02"
        ]
      }
    ],
    "useSpp": false,
    "dpi": 200,
    "widthDots": 384,
    "canPrintLabel": false,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 180,
        "delayMs": 2
      },
      "imageEncoding": "tiny_rle",
      "postPrintFeedCount": 2,
      "bleMtuRequest": 23,
      "paperPresets": [
        {
          "key": "default_384r",
          "label": "Default",
          "paperWidthPx": 384,
          "renderWidthPx": 384
        }
      ]
    }
  },
  {
    "modelKey": "ly03",
    "profileKey": "ly03",
    "family": "tiny",
    "originIds": [
      "com.frogtosea.tinyPrint"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "prefixes": [
          "LY03"
        ]
      }
    ],
    "useSpp": false,
    "dpi": 200,
    "widthDots": 384,
    "canPrintLabel": false,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 83,
        "delayMs": 6
      },
      "imageEncoding": "tiny_rle",
      "postPrintFeedCount": 2,
      "paperPresets": [
        {
          "key": "default_384r",
          "label": "Default",
          "paperWidthPx": 384,
          "renderWidthPx": 384
        }
      ]
    }
  },
  {
    "modelKey": "ly05",
    "profileKey": "ly05",
    "family": "tiny",
    "originIds": [
      "com.frogtosea.tinyPrint"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "prefixes": [
          "LY05"
        ]
      }
    ],
    "useSpp": false,
    "dpi": 200,
    "widthDots": 576,
    "canPrintLabel": false,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 153,
        "delayMs": 6
      },
      "imageEncoding": "tiny_rle",
      "postPrintFeedCount": 2,
      "paperPresets": [
        {
          "key": "default_576r",
          "label": "Default",
          "paperWidthPx": 576,
          "renderWidthPx": 576
        }
      ]
    }
  },
  {
    "modelKey": "ly10",
    "profileKey": "ly10",
    "family": "tiny_prefixed",
    "variant": "esc_star",
    "originIds": [
      "com.frogtosea.tinyPrint"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "prefixes": [
          "LY10"
        ]
      }
    ],
    "useSpp": true,
    "dpi": 200,
    "widthDots": 384,
    "canPrintLabel": false,
    "continuous": true
  },
  {
    "modelKey": "lp100",
    "profileKey": "lp100",
    "family": "tiny_prefixed",
    "variant": "esc_star",
    "originIds": [
      "com.frogtosea.tinyPrint"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "exactNames": [
          "LP100"
        ],
        "prefixes": [
          "LP100"
        ]
      }
    ],
    "useSpp": true,
    "dpi": 200,
    "widthDots": 384,
    "canPrintLabel": false,
    "continuous": true
  },
  {
    "modelKey": "ly11",
    "profileKey": "ly11",
    "family": "tiny_prefixed",
    "variant": "esc_star",
    "originIds": [
      "com.frogtosea.tinyPrint"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "prefixes": [
          "LY11"
        ]
      }
    ],
    "useSpp": true,
    "dpi": 300,
    "widthDots": 576,
    "canPrintLabel": false,
    "continuous": true
  },
  {
    "modelKey": "mx02",
    "profileKey": "mx02",
    "family": "v5g",
    "originIds": [
      "com.fun.mxw",
      "com.bleem.liugm"
    ],
    "whitespaceMode": "remove",
    "detections": [
      {
        "exactNames": [
          "MX02"
        ]
      }
    ],
    "useSpp": false,
    "dpi": 200,
    "widthDots": 384,
    "canPrintLabel": false,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 123,
        "delayMs": 4
      },
      "imageEncoding": "v5g_dot",
      "postPrintFeedCount": 1,
      "paperPresets": [
        {
          "key": "default_384r",
          "label": "Default",
          "paperWidthPx": 384,
          "renderWidthPx": 384
        }
      ]
    }
  },
  {
    "modelKey": "mx03",
    "profileKey": "mx03",
    "family": "v5g",
    "originIds": [
      "com.fun.mxw",
      "com.bleem.liugm"
    ],
    "whitespaceMode": "remove",
    "detections": [
      {
        "exactNames": [
          "MX03"
        ]
      }
    ],
    "useSpp": false,
    "dpi": 200,
    "widthDots": 576,
    "canPrintLabel": false,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 123,
        "delayMs": 4
      },
      "imageEncoding": "v5g_dot",
      "postPrintFeedCount": 1,
      "paperPresets": [
        {
          "key": "default_576r",
          "label": "Default",
          "paperWidthPx": 576,
          "renderWidthPx": 576
        }
      ]
    }
  },
  {
    "modelKey": "mx05",
    "profileKey": "v5g_small_203",
    "family": "v5g",
    "originIds": [
      "com.fun.mxw",
      "com.bleem.liugm"
    ],
    "whitespaceMode": "remove",
    "detections": [
      {
        "exactNames": [
          "MX05",
          "MX06",
          "MXTP-100",
          "CYLOBTPRINTER",
          "EWTTOET-Z0499"
        ]
      }
    ],
    "useSpp": false,
    "dpi": 200,
    "widthDots": 384,
    "canPrintLabel": false,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 63,
        "delayMs": 6
      },
      "imageEncoding": "v5g_dot",
      "postPrintFeedCount": 1,
      "paperPresets": [
        {
          "key": "default_384r",
          "label": "Default",
          "paperWidthPx": 384,
          "renderWidthPx": 384
        }
      ]
    }
  },
  {
    "modelKey": "mx08",
    "profileKey": "v5g_small_203",
    "family": "v5g",
    "originIds": [
      "com.fun.mxw",
      "com.bleem.liugm"
    ],
    "whitespaceMode": "remove",
    "detections": [
      {
        "exactNames": [
          "MX08"
        ]
      }
    ],
    "useSpp": false,
    "dpi": 200,
    "widthDots": 384,
    "canPrintLabel": false,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 63,
        "delayMs": 6
      },
      "imageEncoding": "v5g_dot",
      "postPrintFeedCount": 1,
      "paperPresets": [
        {
          "key": "default_384r",
          "label": "Default",
          "paperWidthPx": 384,
          "renderWidthPx": 384
        }
      ]
    }
  },
  {
    "modelKey": "mx09",
    "profileKey": "v5g_small_203",
    "family": "v5g",
    "originIds": [
      "com.fun.mxw",
      "com.bleem.liugm"
    ],
    "whitespaceMode": "remove",
    "detections": [
      {
        "exactNames": [
          "MX09"
        ]
      }
    ],
    "useSpp": false,
    "dpi": 200,
    "widthDots": 384,
    "canPrintLabel": false,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 63,
        "delayMs": 6
      },
      "imageEncoding": "v5g_dot",
      "postPrintFeedCount": 1,
      "paperPresets": [
        {
          "key": "default_384r",
          "label": "Default",
          "paperWidthPx": 384,
          "renderWidthPx": 384
        }
      ]
    }
  },
  {
    "modelKey": "mx10",
    "profileKey": "v5g_small_203",
    "family": "v5g",
    "originIds": [
      "com.fun.mxw",
      "com.bleem.liugm"
    ],
    "whitespaceMode": "remove",
    "detections": [
      {
        "exactNames": [
          "MX10",
          "AZ-P2108X",
          "MXW009",
          "KP-IM606",
          "GV-MA211"
        ]
      }
    ],
    "useSpp": false,
    "dpi": 200,
    "widthDots": 384,
    "canPrintLabel": false,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 63,
        "delayMs": 6
      },
      "imageEncoding": "v5g_dot",
      "postPrintFeedCount": 1,
      "paperPresets": [
        {
          "key": "default_384r",
          "label": "Default",
          "paperWidthPx": 384,
          "renderWidthPx": 384
        }
      ]
    }
  },
  {
    "modelKey": "mx11",
    "profileKey": "v5g_small_203",
    "family": "v5g",
    "originIds": [
      "com.fun.mxw",
      "com.bleem.liugm"
    ],
    "whitespaceMode": "remove",
    "detections": [
      {
        "exactNames": [
          "MX11",
          "MX12"
        ]
      }
    ],
    "useSpp": false,
    "dpi": 200,
    "widthDots": 384,
    "canPrintLabel": false,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 63,
        "delayMs": 6
      },
      "imageEncoding": "v5g_dot",
      "postPrintFeedCount": 1,
      "paperPresets": [
        {
          "key": "default_384r",
          "label": "Default",
          "paperWidthPx": 384,
          "renderWidthPx": 384
        }
      ]
    }
  },
  {
    "modelKey": "p5ai",
    "profileKey": "m01",
    "family": "tiny",
    "originIds": [
      "com.frogtosea.tinyPrint"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "prefixes": [
          "P5AI",
          "PR07",
          "XW003",
          "XW009",
          "M01",
          "AI01"
        ]
      }
    ],
    "useSpp": false,
    "dpi": 200,
    "widthDots": 384,
    "canPrintLabel": false,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 180,
        "delayMs": 5
      },
      "imageEncoding": "tiny_rle",
      "postPrintFeedCount": 2,
      "bleMtuRequest": 23,
      "paperPresets": [
        {
          "key": "default_384r",
          "label": "Default",
          "paperWidthPx": 384,
          "renderWidthPx": 384
        }
      ]
    }
  },
  {
    "modelKey": "pr02",
    "profileKey": "pr02",
    "family": "tiny",
    "originIds": [
      "com.frogtosea.tinyPrint"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "prefixes": [
          "PR02",
          "XW008"
        ]
      }
    ],
    "useSpp": false,
    "dpi": 200,
    "widthDots": 384,
    "canPrintLabel": true,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 123,
        "delayMs": 6
      },
      "imageEncoding": "tiny_rle",
      "postPrintFeedCount": 2,
      "paperPresets": [
        {
          "key": "default_384r",
          "label": "Default",
          "paperWidthPx": 384,
          "renderWidthPx": 384
        }
      ]
    }
  },
  {
    "modelKey": "xw001",
    "profileKey": "xw001",
    "family": "tiny",
    "originIds": [
      "com.frogtosea.tinyPrint"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "prefixes": [
          "XW001"
        ]
      }
    ],
    "useSpp": false,
    "dpi": 200,
    "widthDots": 384,
    "canPrintLabel": false,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 180,
        "delayMs": 2
      },
      "imageEncoding": "tiny_raw",
      "postPrintFeedCount": 2,
      "bleMtuRequest": 23,
      "paperPresets": [
        {
          "key": "default_384r",
          "label": "Default",
          "paperWidthPx": 384,
          "renderWidthPx": 384
        }
      ]
    }
  },
  {
    "modelKey": "pr30",
    "profileKey": "pr30",
    "family": "tiny",
    "originIds": [
      "com.frogtosea.tinyPrint"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "prefixes": [
          "PR30"
        ]
      }
    ],
    "useSpp": false,
    "dpi": 200,
    "widthDots": 576,
    "canPrintLabel": false,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 183,
        "delayMs": 4
      },
      "imageEncoding": "tiny_rle",
      "postPrintFeedCount": 2,
      "paperPresets": [
        {
          "key": "default_576r",
          "label": "Default",
          "paperWidthPx": 576,
          "renderWidthPx": 576
        }
      ]
    }
  },
  {
    "modelKey": "xw002",
    "profileKey": "xw002",
    "family": "tiny",
    "originIds": [
      "com.frogtosea.tinyPrint"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "prefixes": [
          "XW002"
        ]
      }
    ],
    "useSpp": false,
    "dpi": 300,
    "widthDots": 576,
    "canPrintLabel": false,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 180,
        "delayMs": 2
      },
      "imageEncoding": "tiny_rle",
      "postPrintFeedCount": 2,
      "bleMtuRequest": 23,
      "paperPresets": [
        {
          "key": "default_576r",
          "label": "Default",
          "paperWidthPx": 576,
          "renderWidthPx": 576
        }
      ]
    }
  },
  {
    "modelKey": "xw004",
    "profileKey": "pr35",
    "family": "tiny",
    "originIds": [
      "com.frogtosea.tinyPrint"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "prefixes": [
          "XW004",
          "PR35"
        ]
      }
    ],
    "useSpp": false,
    "dpi": 200,
    "widthDots": 576,
    "canPrintLabel": false,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 183,
        "delayMs": 6
      },
      "imageEncoding": "tiny_rle",
      "postPrintFeedCount": 2,
      "paperPresets": [
        {
          "key": "default_576r",
          "label": "Default",
          "paperWidthPx": 576,
          "renderWidthPx": 576
        }
      ]
    }
  },
  {
    "modelKey": "s101",
    "profileKey": "s101",
    "family": "tiny",
    "originIds": [
      "com.frogtosea.tinyPrint"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "prefixes": [
          "S101"
        ]
      }
    ],
    "useSpp": false,
    "dpi": 200,
    "widthDots": 384,
    "canPrintLabel": false,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 123,
        "delayMs": 6
      },
      "imageEncoding": "tiny_rle",
      "postPrintFeedCount": 2,
      "paperPresets": [
        {
          "key": "default_384r",
          "label": "Default",
          "paperWidthPx": 384,
          "renderWidthPx": 384
        }
      ]
    }
  },
  {
    "modelKey": "s102",
    "profileKey": "s102_2",
    "family": "tiny",
    "originIds": [
      "com.frogtosea.tinyPrint"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "prefixes": [
          "S102"
        ]
      }
    ],
    "useSpp": false,
    "dpi": 200,
    "widthDots": 384,
    "canPrintLabel": false,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 123,
        "delayMs": 6
      },
      "imageEncoding": "tiny_rle",
      "postPrintFeedCount": 2,
      "paperPresets": [
        {
          "key": "default_384r",
          "label": "Default",
          "paperWidthPx": 384,
          "renderWidthPx": 384
        }
      ]
    }
  },
  {
    "modelKey": "zhhc",
    "profileKey": "zhhc",
    "family": "tiny",
    "originIds": [
      "com.frogtosea.tinyPrint"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "prefixes": [
          "ZHHC"
        ]
      }
    ],
    "useSpp": false,
    "dpi": 200,
    "widthDots": 384,
    "canPrintLabel": false,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 123,
        "delayMs": 4
      },
      "imageEncoding": "tiny_rle",
      "postPrintFeedCount": 2,
      "bleMtuRequest": 23,
      "paperPresets": [
        {
          "key": "default_384r",
          "label": "Default",
          "paperWidthPx": 384,
          "renderWidthPx": 384
        }
      ]
    }
  },
  {
    "modelKey": "a33",
    "profileKey": "a33",
    "family": "tiny",
    "originIds": [
      "com.frogtosea.tinyPrint"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "prefixes": [
          "A33"
        ]
      }
    ],
    "useSpp": true,
    "dpi": 200,
    "widthDots": 384,
    "canPrintLabel": true,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 183,
        "delayMs": 4
      },
      "imageEncoding": "tiny_rle",
      "postPrintFeedCount": 2,
      "paperPresets": [
        {
          "key": "default_384r",
          "label": "Default",
          "paperWidthPx": 384,
          "renderWidthPx": 384
        }
      ]
    }
  },
  {
    "modelKey": "a43",
    "profileKey": "a43",
    "family": "tiny",
    "variant": "line_eight",
    "originIds": [
      "com.frogtosea.tinyPrint"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "prefixes": [
          "A43"
        ]
      }
    ],
    "useSpp": true,
    "dpi": 200,
    "widthDots": 1632,
    "canPrintLabel": false,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 300,
        "delayMs": 4
      },
      "imageEncoding": "tiny_rle",
      "postPrintFeedCount": 2,
      "paperPresets": [
        {
          "key": "plain_1600r_1632p_32pl",
          "label": "Plain roll",
          "paperMode": "plain",
          "paperWidthPx": 1632,
          "renderWidthPx": 1600,
          "leftPaddingPx": 32
        },
        {
          "key": "a4sheet_1600r_1632p_32pl",
          "label": "A4 sheet",
          "paperMode": "a4_sheet",
          "paperWidthPx": 1632,
          "renderWidthPx": 1600,
          "leftPaddingPx": 32
        }
      ]
    }
  },
  {
    "modelKey": "hd1",
    "profileKey": "hd1",
    "family": "tiny",
    "originIds": [
      "com.frogtosea.tinyPrint"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "prefixes": [
          "HD1"
        ]
      }
    ],
    "useSpp": false,
    "dpi": 200,
    "widthDots": 576,
    "canPrintLabel": false,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 183,
        "delayMs": 6
      },
      "imageEncoding": "tiny_rle",
      "postPrintFeedCount": 2,
      "paperPresets": [
        {
          "key": "default_576r",
          "label": "Default",
          "paperWidthPx": 576,
          "renderWidthPx": 576
        }
      ]
    }
  },
  {
    "modelKey": "p10",
    "profileKey": "p10",
    "family": "tiny",
    "originIds": [
      "com.frogtosea.tinyPrint"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "prefixes": [
          "P10"
        ]
      }
    ],
    "useSpp": false,
    "dpi": 200,
    "widthDots": 384,
    "canPrintLabel": false,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 123,
        "delayMs": 6
      },
      "imageEncoding": "tiny_rle",
      "postPrintFeedCount": 2,
      "paperPresets": [
        {
          "key": "default_384r",
          "label": "Default",
          "paperWidthPx": 384,
          "renderWidthPx": 384
        }
      ]
    }
  },
  {
    "modelKey": "s01",
    "profileKey": "s01",
    "family": "tiny",
    "originIds": [
      "com.frogtosea.tinyPrint"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "prefixes": [
          "S01"
        ]
      }
    ],
    "useSpp": false,
    "dpi": 200,
    "widthDots": 384,
    "canPrintLabel": false,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 123,
        "delayMs": 6
      },
      "imageEncoding": "tiny_rle",
      "postPrintFeedCount": 2,
      "bleMtuRequest": 23,
      "paperPresets": [
        {
          "key": "default_384r",
          "label": "Default",
          "paperWidthPx": 384,
          "renderWidthPx": 384
        }
      ]
    }
  },
  {
    "modelKey": "v5x",
    "profileKey": "v5x",
    "family": "v5x",
    "originIds": [
      "com.fun.mxw",
      "com.bleem.liugm"
    ],
    "whitespaceMode": "remove",
    "detections": [
      {
        "exactNames": [
          "X1",
          "X2",
          "MXW01",
          "C17",
          "MXW-W5",
          "PORTABLEPRINTER",
          "INSTANTPRINTPLUS",
          "REKA",
          "HDMDT-00"
        ]
      },
      {
        "exactNames": [
          "MX01",
          "MX05",
          "MX06",
          "MX08",
          "MX09",
          "MX10",
          "MX11",
          "MX12",
          "MX13",
          "MXTP-100",
          "MXPC-100",
          "AZ-P2108X",
          "PD01",
          "URBANWORXKIDSCAMERA",
          "CYLOBTPRINTER",
          "XOPOPPY",
          "BQ01",
          "EWTTOET-Z0499",
          "BQ05",
          "BQ95B",
          "BQ95C",
          "BQ95",
          "BQ06B",
          "BQ06",
          "BQ07",
          "BQ7A",
          "BQ7B",
          "BQ08",
          "BQ96",
          "MXW009",
          "MXW010",
          "EWTTOET-N3689",
          "EWTTOET-N3687",
          "KP-IM606",
          "GV-MA211",
          "X6",
          "K06",
          "MX02",
          "MX03",
          "MX07",
          "MINIPRINTER",
          "JL-BR22",
          "BQ02",
          "BQ03"
        ],
        "manufacturerDataSuffixes": [
          "59"
        ],
        "manufacturerDataLengths": [
          5,
          7
        ]
      }
    ],
    "useSpp": false,
    "dpi": 203,
    "widthDots": 384,
    "canPrintLabel": true,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 123,
        "delayMs": 4
      },
      "imageEncoding": "v5x_dot",
      "postPrintFeedCount": 2,
      "paperPresets": [
        {
          "key": "plain_384r",
          "label": "Plain roll",
          "paperMode": "plain",
          "paperWidthPx": 384,
          "renderWidthPx": 384
        },
        {
          "key": "tag_384r",
          "label": "Tag",
          "paperMode": "tag",
          "paperWidthPx": 384,
          "renderWidthPx": 384
        },
        {
          "key": "v5x_tag_40x20",
          "label": "40 × 20 mm gap label",
          "paperMode": "tag",
          "paperWidthPx": 384,
          "renderWidthPx": 320,
          "rasterWidthPx": 384,
          "renderHeightPx": 160,
          "rasterHeightPx": 160,
          "paperHeightPx": 160,
          "nominalWidthMm": 40,
          "nominalHeightMm": 20
        },
        {
          "key": "v5x_tag_50x15",
          "label": "50 × 15 mm gap label",
          "paperMode": "tag",
          "paperWidthPx": 384,
          "renderWidthPx": 384,
          "rasterWidthPx": 384,
          "renderHeightPx": 120,
          "rasterHeightPx": 120,
          "paperHeightPx": 120,
          "nominalWidthMm": 50,
          "nominalHeightMm": 15
        },
        {
          "key": "v5x_tag_50x70",
          "label": "50 × 70 mm gap label",
          "paperMode": "tag",
          "paperWidthPx": 384,
          "renderWidthPx": 384,
          "rasterWidthPx": 384,
          "renderHeightPx": 560,
          "rasterHeightPx": 560,
          "paperHeightPx": 560,
          "nominalWidthMm": 50,
          "nominalHeightMm": 70
        },
        {
          "key": "v5x_tag_50x30",
          "label": "50 × 30 mm gap label",
          "paperMode": "tag",
          "paperWidthPx": 384,
          "renderWidthPx": 384,
          "rasterWidthPx": 384,
          "renderHeightPx": 240,
          "rasterHeightPx": 240,
          "paperHeightPx": 240,
          "nominalWidthMm": 50,
          "nominalHeightMm": 30
        }
      ]
    }
  },
  {
    "modelKey": "x16",
    "profileKey": "x16",
    "family": "tiny",
    "originIds": [
      "com.frogtosea.tinyPrint"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "prefixes": [
          "X16",
          "Audio Print",
          "A2",
          "A3"
        ]
      }
    ],
    "useSpp": true,
    "dpi": 200,
    "widthDots": 384,
    "canPrintLabel": false,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 180,
        "delayMs": 4
      },
      "imageEncoding": "tiny_rle",
      "postPrintFeedCount": 2,
      "paperPresets": [
        {
          "key": "default_384r",
          "label": "Default",
          "paperWidthPx": 384,
          "renderWidthPx": 384
        }
      ]
    }
  },
  {
    "modelKey": "m2",
    "profileKey": "m2",
    "family": "tiny",
    "originIds": [
      "com.frogtosea.tinyPrint"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "prefixes": [
          "M2"
        ]
      }
    ],
    "useSpp": false,
    "dpi": 200,
    "widthDots": 384,
    "canPrintLabel": true,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 83,
        "delayMs": 4
      },
      "imageEncoding": "tiny_rle",
      "postPrintFeedCount": 2,
      "paperPresets": [
        {
          "key": "default_384r",
          "label": "Default",
          "paperWidthPx": 384,
          "renderWidthPx": 384
        }
      ]
    }
  },
  {
    "modelKey": "p4",
    "profileKey": "p4",
    "family": "tiny",
    "variant": "line_eight",
    "originIds": [
      "com.frogtosea.tinyPrint"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "prefixes": [
          "P4"
        ]
      }
    ],
    "useSpp": true,
    "dpi": 200,
    "widthDots": 1624,
    "canPrintLabel": false,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 512,
        "delayMs": 4
      },
      "imageEncoding": "tiny_rle",
      "postPrintFeedCount": 2,
      "paperPresets": [
        {
          "key": "plain_1600r_1624p_24pl",
          "label": "Plain roll",
          "paperMode": "plain",
          "paperWidthPx": 1624,
          "renderWidthPx": 1600,
          "leftPaddingPx": 24
        },
        {
          "key": "a4sheet_1600r_1624p_24pl",
          "label": "A4 sheet",
          "paperMode": "a4_sheet",
          "paperWidthPx": 1624,
          "renderWidthPx": 1600,
          "leftPaddingPx": 24
        }
      ]
    }
  },
  {
    "modelKey": "p6",
    "profileKey": "p6",
    "family": "tiny",
    "originIds": [
      "com.frogtosea.tinyPrint"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "prefixes": [
          "P6"
        ]
      }
    ],
    "useSpp": true,
    "dpi": 200,
    "widthDots": 384,
    "canPrintLabel": true,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 180,
        "delayMs": 4
      },
      "imageEncoding": "tiny_rle",
      "postPrintFeedCount": 2,
      "paperPresets": [
        {
          "key": "default_384r",
          "label": "Default",
          "paperWidthPx": 384,
          "renderWidthPx": 384
        }
      ]
    }
  },
  {
    "modelKey": "p7",
    "profileKey": "p7",
    "family": "tiny",
    "originIds": [
      "com.frogtosea.tinyPrint"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "prefixes": [
          "P7"
        ]
      }
    ],
    "useSpp": true,
    "dpi": 200,
    "widthDots": 384,
    "canPrintLabel": true,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 183,
        "delayMs": 4
      },
      "imageEncoding": "tiny_rle",
      "postPrintFeedCount": 2,
      "paperPresets": [
        {
          "key": "default_384r",
          "label": "Default",
          "paperWidthPx": 384,
          "renderWidthPx": 384
        }
      ]
    }
  },
  {
    "modelKey": "u1",
    "profileKey": "u1",
    "family": "tiny",
    "originIds": [
      "com.frogtosea.tinyPrint"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "prefixes": [
          "U1"
        ]
      }
    ],
    "useSpp": true,
    "dpi": 200,
    "widthDots": 384,
    "canPrintLabel": true,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 180,
        "delayMs": 4
      },
      "imageEncoding": "tiny_rle",
      "postPrintFeedCount": 2,
      "paperPresets": [
        {
          "key": "default_384r",
          "label": "Default",
          "paperWidthPx": 384,
          "renderWidthPx": 384
        }
      ]
    }
  },
  {
    "modelKey": "x1",
    "profileKey": "x1",
    "family": "tiny",
    "originIds": [
      "com.frogtosea.tinyPrint"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "prefixes": [
          "X1"
        ]
      }
    ],
    "useSpp": false,
    "dpi": 200,
    "widthDots": 576,
    "canPrintLabel": false,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 183,
        "delayMs": 6
      },
      "imageEncoding": "tiny_rle",
      "postPrintFeedCount": 2,
      "paperPresets": [
        {
          "key": "default_576r",
          "label": "Default",
          "paperWidthPx": 576,
          "renderWidthPx": 576
        }
      ]
    }
  },
  {
    "modelKey": "x5",
    "profileKey": "x5_2",
    "family": "tiny",
    "originIds": [
      "com.frogtosea.tinyPrint"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "prefixes": [
          "X5"
        ]
      }
    ],
    "useSpp": false,
    "dpi": 200,
    "widthDots": 384,
    "canPrintLabel": true,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 123,
        "delayMs": 6
      },
      "imageEncoding": "tiny_rle",
      "postPrintFeedCount": 2,
      "paperPresets": [
        {
          "key": "default_384r",
          "label": "Default",
          "paperWidthPx": 384,
          "renderWidthPx": 384
        }
      ]
    }
  },
  {
    "modelKey": "x6",
    "profileKey": "x6",
    "family": "tiny",
    "originIds": [
      "com.frogtosea.tinyPrint"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "prefixes": [
          "X6"
        ]
      }
    ],
    "useSpp": false,
    "dpi": 200,
    "widthDots": 384,
    "canPrintLabel": true,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 123,
        "delayMs": 4
      },
      "imageEncoding": "tiny_rle",
      "postPrintFeedCount": 2,
      "paperPresets": [
        {
          "key": "default_384r",
          "label": "Default",
          "paperWidthPx": 384,
          "renderWidthPx": 384
        }
      ]
    }
  },
  {
    "modelKey": "x7",
    "profileKey": "x7",
    "family": "tiny",
    "originIds": [
      "com.frogtosea.tinyPrint"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "prefixes": [
          "X7"
        ]
      }
    ],
    "useSpp": false,
    "dpi": 200,
    "widthDots": 384,
    "canPrintLabel": true,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 123,
        "delayMs": 6
      },
      "imageEncoding": "tiny_rle",
      "postPrintFeedCount": 2,
      "paperPresets": [
        {
          "key": "default_384r",
          "label": "Default",
          "paperWidthPx": 384,
          "renderWidthPx": 384
        }
      ]
    }
  },
  {
    "modelKey": "x8",
    "profileKey": "x8",
    "family": "tiny",
    "variant": "line_eight",
    "originIds": [
      "com.frogtosea.tinyPrint"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "prefixes": [
          "X8"
        ]
      }
    ],
    "useSpp": true,
    "dpi": 200,
    "widthDots": 1664,
    "canPrintLabel": false,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 183,
        "delayMs": 4
      },
      "imageEncoding": "tiny_rle",
      "postPrintFeedCount": 2,
      "paperPresets": [
        {
          "key": "plain_1600r_1664p_64pl",
          "label": "Plain roll",
          "paperMode": "plain",
          "paperWidthPx": 1664,
          "renderWidthPx": 1600,
          "leftPaddingPx": 64
        },
        {
          "key": "a4sheet_1600r_1664p_64pl",
          "label": "A4 sheet",
          "paperMode": "a4_sheet",
          "paperWidthPx": 1664,
          "renderWidthPx": 1600,
          "leftPaddingPx": 64
        }
      ]
    }
  },
  {
    "modelKey": "yt01_v5g",
    "profileKey": "v5g_small_203",
    "family": "v5g",
    "originIds": [
      "com.fun.mxw",
      "com.bleem.liugm"
    ],
    "whitespaceMode": "remove",
    "detections": [
      {
        "exactNames": [
          "YT01",
          "YT02",
          "MX01",
          "MXPC-100",
          "URBANWORXKIDSCAMERA",
          "BQ01",
          "BQ05",
          "BQ95B",
          "BQ95C",
          "BQ95",
          "BQ06B",
          "BQ06",
          "BQ07",
          "BQ7A",
          "BQ7B",
          "BQ08",
          "BQ96",
          "EWTTOET-N3689",
          "EWTTOET-N3687",
          "X6",
          "K06"
        ]
      }
    ],
    "useSpp": false,
    "dpi": 200,
    "widthDots": 384,
    "canPrintLabel": false,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 63,
        "delayMs": 6
      },
      "imageEncoding": "v5g_dot",
      "postPrintFeedCount": 1,
      "paperPresets": [
        {
          "key": "default_384r",
          "label": "Default",
          "paperWidthPx": 384,
          "renderWidthPx": 384
        }
      ]
    }
  },
  {
    "modelKey": "mx07_v5g",
    "profileKey": "mx07",
    "family": "v5g",
    "originIds": [
      "com.fun.mxw",
      "com.bleem.liugm"
    ],
    "whitespaceMode": "remove",
    "detections": [
      {
        "exactNames": [
          "MX07"
        ]
      }
    ],
    "useSpp": false,
    "dpi": 200,
    "widthDots": 384,
    "canPrintLabel": false,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 63,
        "delayMs": 6
      },
      "imageEncoding": "v5g_dot",
      "postPrintFeedCount": 1,
      "paperPresets": [
        {
          "key": "default_384r",
          "label": "Default",
          "paperWidthPx": 384,
          "renderWidthPx": 384
        }
      ]
    }
  },
  {
    "modelKey": "mx13_v5g",
    "profileKey": "v5g_small_203",
    "family": "v5g",
    "originIds": [
      "com.fun.mxw",
      "com.bleem.liugm"
    ],
    "whitespaceMode": "remove",
    "detections": [
      {
        "exactNames": [
          "MX13",
          "XOPOPPY"
        ]
      }
    ],
    "useSpp": false,
    "dpi": 200,
    "widthDots": 384,
    "canPrintLabel": false,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 63,
        "delayMs": 6
      },
      "imageEncoding": "v5g_dot",
      "postPrintFeedCount": 1,
      "paperPresets": [
        {
          "key": "default_384r",
          "label": "Default",
          "paperWidthPx": 384,
          "renderWidthPx": 384
        }
      ]
    }
  },
  {
    "modelKey": "pd01_v5g",
    "profileKey": "v5g_small_203",
    "family": "v5g",
    "originIds": [
      "com.fun.mxw",
      "com.bleem.liugm"
    ],
    "whitespaceMode": "remove",
    "detections": [
      {
        "exactNames": [
          "PD01"
        ]
      }
    ],
    "useSpp": false,
    "dpi": 200,
    "widthDots": 384,
    "canPrintLabel": false,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 63,
        "delayMs": 6
      },
      "imageEncoding": "v5g_dot",
      "postPrintFeedCount": 1,
      "paperPresets": [
        {
          "key": "default_384r",
          "label": "Default",
          "paperWidthPx": 384,
          "renderWidthPx": 384
        }
      ]
    }
  },
  {
    "modelKey": "miniprinter_v5g",
    "profileKey": "gt02_v5g",
    "family": "v5g",
    "originIds": [
      "com.fun.mxw",
      "com.bleem.liugm"
    ],
    "whitespaceMode": "remove",
    "detections": [
      {
        "exactNames": [
          "MINIPRINTER",
          "JL-BR22"
        ]
      }
    ],
    "useSpp": false,
    "dpi": 200,
    "widthDots": 384,
    "canPrintLabel": false,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 63,
        "delayMs": 6
      },
      "imageEncoding": "v5g_dot",
      "postPrintFeedCount": 1,
      "paperPresets": [
        {
          "key": "default_384r",
          "label": "Default",
          "paperWidthPx": 384,
          "renderWidthPx": 384
        }
      ]
    }
  },
  {
    "modelKey": "bq02_v5g",
    "profileKey": "bq02",
    "family": "v5g",
    "originIds": [
      "com.fun.mxw",
      "com.bleem.liugm"
    ],
    "whitespaceMode": "remove",
    "detections": [
      {
        "exactNames": [
          "BQ02",
          "BQ03",
          "BQ17"
        ]
      }
    ],
    "useSpp": false,
    "dpi": 200,
    "widthDots": 384,
    "canPrintLabel": false,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 63,
        "delayMs": 6
      },
      "imageEncoding": "v5g_dot",
      "postPrintFeedCount": 1,
      "paperPresets": [
        {
          "key": "default_384r",
          "label": "Default",
          "paperWidthPx": 384,
          "renderWidthPx": 384
        }
      ]
    }
  },
  {
    "modelKey": "mxw010_v5g",
    "profileKey": "v5g_small_203",
    "family": "v5g",
    "originIds": [
      "com.fun.mxw",
      "com.bleem.liugm"
    ],
    "whitespaceMode": "remove",
    "detections": [
      {
        "exactNames": [
          "MXW010"
        ]
      }
    ],
    "useSpp": false,
    "dpi": 200,
    "widthDots": 384,
    "canPrintLabel": false,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 63,
        "delayMs": 6
      },
      "imageEncoding": "v5g_dot",
      "postPrintFeedCount": 1,
      "paperPresets": [
        {
          "key": "default_384r",
          "label": "Default",
          "paperWidthPx": 384,
          "renderWidthPx": 384
        }
      ]
    }
  },
  {
    "modelKey": "luck_a2",
    "profileKey": "luck_a2",
    "family": "luck_normal",
    "originIds": [
      "com.dingdang.newprint"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "prefixes": [
          "PPA2_"
        ],
        "marketingNames": [
          "A2",
          "A2_EY48D",
          "A2_LYiN48D_ITSR"
        ]
      }
    ],
    "useSpp": true,
    "dpi": 203,
    "widthDots": 384,
    "canPrintLabel": false,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 180,
        "delayMs": 4
      },
      "imageEncoding": "luck_normal_raw",
      "postPrintFeedCount": 2,
      "paperPresets": [
        {
          "key": "plain_384r",
          "label": "Plain roll",
          "paperMode": "plain",
          "paperWidthPx": 384,
          "renderWidthPx": 384,
          "nominalWidthMm": 50
        },
        {
          "key": "tag_384r",
          "label": "Tag",
          "paperMode": "tag",
          "paperWidthPx": 384,
          "renderWidthPx": 384
        },
        {
          "key": "blacktag_384r",
          "label": "Black tag",
          "paperMode": "black_tag",
          "paperWidthPx": 384,
          "renderWidthPx": 384
        },
        {
          "key": "tattoo_384r",
          "label": "Tattoo",
          "paperMode": "tattoo",
          "paperWidthPx": 384,
          "renderWidthPx": 384
        },
        {
          "key": "luck_label_50x15_384r_203dpi",
          "label": "50 × 15 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 384,
          "renderWidthPx": 380,
          "renderHeightPx": 120,
          "rasterWidthPx": 384,
          "rasterHeightPx": 120,
          "paperHeightPx": 120,
          "nominalWidthMm": 50,
          "nominalHeightMm": 15
        },
        {
          "key": "luck_label_50x20_384r_203dpi",
          "label": "50 × 20 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 384,
          "renderWidthPx": 380,
          "renderHeightPx": 160,
          "rasterWidthPx": 384,
          "rasterHeightPx": 160,
          "paperHeightPx": 160,
          "nominalWidthMm": 50,
          "nominalHeightMm": 20
        },
        {
          "key": "luck_label_50x30_384r_203dpi",
          "label": "50 × 30 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 384,
          "renderWidthPx": 380,
          "renderHeightPx": 240,
          "rasterWidthPx": 384,
          "rasterHeightPx": 240,
          "paperHeightPx": 240,
          "nominalWidthMm": 50,
          "nominalHeightMm": 30
        },
        {
          "key": "luck_label_50x40_384r_203dpi",
          "label": "50 × 40 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 384,
          "renderWidthPx": 380,
          "renderHeightPx": 320,
          "rasterWidthPx": 384,
          "rasterHeightPx": 320,
          "paperHeightPx": 320,
          "nominalWidthMm": 50,
          "nominalHeightMm": 40
        },
        {
          "key": "luck_label_50x50_384r_203dpi",
          "label": "50 × 50 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 384,
          "renderWidthPx": 380,
          "renderHeightPx": 400,
          "rasterWidthPx": 384,
          "rasterHeightPx": 400,
          "paperHeightPx": 400,
          "nominalWidthMm": 50,
          "nominalHeightMm": 50
        },
        {
          "key": "luck_label_50x60_384r_203dpi",
          "label": "50 × 60 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 384,
          "renderWidthPx": 380,
          "renderHeightPx": 480,
          "rasterWidthPx": 384,
          "rasterHeightPx": 480,
          "paperHeightPx": 480,
          "nominalWidthMm": 50,
          "nominalHeightMm": 60
        }
      ]
    }
  },
  {
    "modelKey": "luck_a2h",
    "profileKey": "luck_a2h",
    "family": "luck_normal",
    "originIds": [
      "com.dingdang.newprint"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "prefixes": [
          "PPA2H_"
        ],
        "marketingNames": [
          "A2H",
          "A2_LYiN48DH"
        ]
      }
    ],
    "useSpp": true,
    "dpi": 300,
    "widthDots": 576,
    "canPrintLabel": false,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 180,
        "delayMs": 4
      },
      "imageEncoding": "luck_normal_raw",
      "postPrintFeedCount": 2,
      "paperPresets": [
        {
          "key": "plain_576r",
          "label": "Plain roll",
          "paperMode": "plain",
          "paperWidthPx": 576,
          "renderWidthPx": 576,
          "nominalWidthMm": 50
        },
        {
          "key": "tag_576r",
          "label": "Tag",
          "paperMode": "tag",
          "paperWidthPx": 576,
          "renderWidthPx": 576
        },
        {
          "key": "blacktag_576r",
          "label": "Black tag",
          "paperMode": "black_tag",
          "paperWidthPx": 576,
          "renderWidthPx": 576
        },
        {
          "key": "tattoo_576r",
          "label": "Tattoo",
          "paperMode": "tattoo",
          "paperWidthPx": 576,
          "renderWidthPx": 576
        },
        {
          "key": "luck_label_50x15_576r_300dpi",
          "label": "50 × 15 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 576,
          "renderWidthPx": 570,
          "renderHeightPx": 180,
          "rasterWidthPx": 576,
          "rasterHeightPx": 180,
          "paperHeightPx": 180,
          "nominalWidthMm": 50,
          "nominalHeightMm": 15
        },
        {
          "key": "luck_label_50x20_576r_300dpi",
          "label": "50 × 20 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 576,
          "renderWidthPx": 570,
          "renderHeightPx": 240,
          "rasterWidthPx": 576,
          "rasterHeightPx": 240,
          "paperHeightPx": 240,
          "nominalWidthMm": 50,
          "nominalHeightMm": 20
        },
        {
          "key": "luck_label_50x30_576r_300dpi",
          "label": "50 × 30 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 576,
          "renderWidthPx": 570,
          "renderHeightPx": 360,
          "rasterWidthPx": 576,
          "rasterHeightPx": 360,
          "paperHeightPx": 360,
          "nominalWidthMm": 50,
          "nominalHeightMm": 30
        },
        {
          "key": "luck_label_50x40_576r_300dpi",
          "label": "50 × 40 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 576,
          "renderWidthPx": 570,
          "renderHeightPx": 480,
          "rasterWidthPx": 576,
          "rasterHeightPx": 480,
          "paperHeightPx": 480,
          "nominalWidthMm": 50,
          "nominalHeightMm": 40
        },
        {
          "key": "luck_label_50x50_576r_300dpi",
          "label": "50 × 50 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 576,
          "renderWidthPx": 570,
          "renderHeightPx": 600,
          "rasterWidthPx": 576,
          "rasterHeightPx": 600,
          "paperHeightPx": 600,
          "nominalWidthMm": 50,
          "nominalHeightMm": 50
        },
        {
          "key": "luck_label_50x60_576r_300dpi",
          "label": "50 × 60 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 576,
          "renderWidthPx": 570,
          "renderHeightPx": 720,
          "rasterWidthPx": 576,
          "rasterHeightPx": 720,
          "paperHeightPx": 720,
          "nominalWidthMm": 50,
          "nominalHeightMm": 60
        }
      ]
    }
  },
  {
    "modelKey": "luck_ppa2l",
    "profileKey": "luck_ppa2l",
    "family": "luck_normal",
    "variant": "lujiang_normal",
    "originIds": [
      "com.dingdang.newprint"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "prefixes": [
          "PPA2L_"
        ]
      }
    ],
    "useSpp": true,
    "dpi": 203,
    "widthDots": 384,
    "canPrintLabel": false,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 180,
        "delayMs": 4
      },
      "imageEncoding": "luck_normal_raw",
      "postPrintFeedCount": 2,
      "paperPresets": [
        {
          "key": "tag_384r",
          "label": "Tag",
          "paperMode": "tag",
          "paperWidthPx": 384,
          "renderWidthPx": 384
        },
        {
          "key": "plain_384r",
          "label": "Plain roll",
          "paperMode": "plain",
          "paperWidthPx": 384,
          "renderWidthPx": 384,
          "nominalWidthMm": 50
        },
        {
          "key": "blacktag_384r",
          "label": "Black tag",
          "paperMode": "black_tag",
          "paperWidthPx": 384,
          "renderWidthPx": 384
        },
        {
          "key": "tattoo_384r",
          "label": "Tattoo",
          "paperMode": "tattoo",
          "paperWidthPx": 384,
          "renderWidthPx": 384
        },
        {
          "key": "luck_label_50x15_384r_203dpi",
          "label": "50 × 15 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 384,
          "renderWidthPx": 380,
          "renderHeightPx": 120,
          "rasterWidthPx": 384,
          "rasterHeightPx": 120,
          "paperHeightPx": 120,
          "nominalWidthMm": 50,
          "nominalHeightMm": 15
        },
        {
          "key": "luck_label_50x20_384r_203dpi",
          "label": "50 × 20 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 384,
          "renderWidthPx": 380,
          "renderHeightPx": 160,
          "rasterWidthPx": 384,
          "rasterHeightPx": 160,
          "paperHeightPx": 160,
          "nominalWidthMm": 50,
          "nominalHeightMm": 20
        },
        {
          "key": "luck_label_50x30_384r_203dpi",
          "label": "50 × 30 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 384,
          "renderWidthPx": 380,
          "renderHeightPx": 240,
          "rasterWidthPx": 384,
          "rasterHeightPx": 240,
          "paperHeightPx": 240,
          "nominalWidthMm": 50,
          "nominalHeightMm": 30
        },
        {
          "key": "luck_label_50x40_384r_203dpi",
          "label": "50 × 40 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 384,
          "renderWidthPx": 380,
          "renderHeightPx": 320,
          "rasterWidthPx": 384,
          "rasterHeightPx": 320,
          "paperHeightPx": 320,
          "nominalWidthMm": 50,
          "nominalHeightMm": 40
        },
        {
          "key": "luck_label_50x50_384r_203dpi",
          "label": "50 × 50 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 384,
          "renderWidthPx": 380,
          "renderHeightPx": 400,
          "rasterWidthPx": 384,
          "rasterHeightPx": 400,
          "paperHeightPx": 400,
          "nominalWidthMm": 50,
          "nominalHeightMm": 50
        },
        {
          "key": "luck_label_50x60_384r_203dpi",
          "label": "50 × 60 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 384,
          "renderWidthPx": 380,
          "renderHeightPx": 480,
          "rasterWidthPx": 384,
          "rasterHeightPx": 480,
          "paperHeightPx": 480,
          "nominalWidthMm": 50,
          "nominalHeightMm": 60
        }
      ]
    }
  },
  {
    "modelKey": "luck_ppa2lh",
    "profileKey": "luck_ppa2lh",
    "family": "luck_normal",
    "variant": "lujiang_normal_h",
    "originIds": [
      "com.dingdang.newprint"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "prefixes": [
          "PPA2LH_"
        ]
      }
    ],
    "useSpp": true,
    "dpi": 300,
    "widthDots": 576,
    "canPrintLabel": false,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 180,
        "delayMs": 4
      },
      "imageEncoding": "luck_normal_raw",
      "postPrintFeedCount": 2,
      "paperPresets": [
        {
          "key": "tag_576r",
          "label": "Tag",
          "paperMode": "tag",
          "paperWidthPx": 576,
          "renderWidthPx": 576
        },
        {
          "key": "plain_576r",
          "label": "Plain roll",
          "paperMode": "plain",
          "paperWidthPx": 576,
          "renderWidthPx": 576,
          "nominalWidthMm": 50
        },
        {
          "key": "blacktag_576r",
          "label": "Black tag",
          "paperMode": "black_tag",
          "paperWidthPx": 576,
          "renderWidthPx": 576
        },
        {
          "key": "tattoo_576r",
          "label": "Tattoo",
          "paperMode": "tattoo",
          "paperWidthPx": 576,
          "renderWidthPx": 576
        },
        {
          "key": "luck_label_50x15_576r_300dpi",
          "label": "50 × 15 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 576,
          "renderWidthPx": 570,
          "renderHeightPx": 180,
          "rasterWidthPx": 576,
          "rasterHeightPx": 180,
          "paperHeightPx": 180,
          "nominalWidthMm": 50,
          "nominalHeightMm": 15
        },
        {
          "key": "luck_label_50x20_576r_300dpi",
          "label": "50 × 20 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 576,
          "renderWidthPx": 570,
          "renderHeightPx": 240,
          "rasterWidthPx": 576,
          "rasterHeightPx": 240,
          "paperHeightPx": 240,
          "nominalWidthMm": 50,
          "nominalHeightMm": 20
        },
        {
          "key": "luck_label_50x30_576r_300dpi",
          "label": "50 × 30 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 576,
          "renderWidthPx": 570,
          "renderHeightPx": 360,
          "rasterWidthPx": 576,
          "rasterHeightPx": 360,
          "paperHeightPx": 360,
          "nominalWidthMm": 50,
          "nominalHeightMm": 30
        },
        {
          "key": "luck_label_50x40_576r_300dpi",
          "label": "50 × 40 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 576,
          "renderWidthPx": 570,
          "renderHeightPx": 480,
          "rasterWidthPx": 576,
          "rasterHeightPx": 480,
          "paperHeightPx": 480,
          "nominalWidthMm": 50,
          "nominalHeightMm": 40
        },
        {
          "key": "luck_label_50x50_576r_300dpi",
          "label": "50 × 50 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 576,
          "renderWidthPx": 570,
          "renderHeightPx": 600,
          "rasterWidthPx": 576,
          "rasterHeightPx": 600,
          "paperHeightPx": 600,
          "nominalWidthMm": 50,
          "nominalHeightMm": 50
        },
        {
          "key": "luck_label_50x60_576r_300dpi",
          "label": "50 × 60 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 576,
          "renderWidthPx": 570,
          "renderHeightPx": 720,
          "rasterWidthPx": 576,
          "rasterHeightPx": 720,
          "paperHeightPx": 720,
          "nominalWidthMm": 50,
          "nominalHeightMm": 60
        }
      ]
    }
  },
  {
    "modelKey": "luck_a40",
    "profileKey": "luck_a40",
    "family": "luck_normal_a4",
    "originIds": [
      "com.dingdang.newprint"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "prefixes": [
          "A40_"
        ]
      }
    ],
    "useSpp": true,
    "dpi": 203,
    "widthDots": 1648,
    "canPrintLabel": false,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 300,
        "delayMs": 4
      },
      "imageEncoding": "luck_normal_raw",
      "postPrintFeedCount": 2,
      "paperPresets": [
        {
          "key": "luck_a4_roll_216mm",
          "label": "216 mm roll",
          "paperMode": "plain",
          "paperWidthPx": 1648,
          "renderWidthPx": 1648,
          "nominalWidthMm": 216
        },
        {
          "key": "luck_a4_roll_56mm",
          "label": "56 mm roll",
          "paperMode": "plain",
          "paperWidthPx": 432,
          "renderWidthPx": 432,
          "nominalWidthMm": 56
        },
        {
          "key": "luck_a4_roll_77mm",
          "label": "77 mm roll",
          "paperMode": "plain",
          "paperWidthPx": 591,
          "renderWidthPx": 591,
          "nominalWidthMm": 77
        },
        {
          "key": "luck_a4_roll_107mm",
          "label": "107 mm roll",
          "paperMode": "plain",
          "paperWidthPx": 832,
          "renderWidthPx": 832,
          "nominalWidthMm": 107
        },
        {
          "key": "luck_a4_roll_148mm",
          "label": "148 mm roll",
          "paperMode": "plain",
          "paperWidthPx": 1184,
          "renderWidthPx": 1184,
          "nominalWidthMm": 148
        },
        {
          "key": "luck_a4_roll_210mm",
          "label": "210 mm roll",
          "paperMode": "plain",
          "paperWidthPx": 1616,
          "renderWidthPx": 1616,
          "nominalWidthMm": 210
        },
        {
          "key": "tag_1648r",
          "label": "Tag",
          "paperMode": "tag",
          "paperWidthPx": 1648,
          "renderWidthPx": 1648
        },
        {
          "key": "blacktag_1648r",
          "label": "Black mark",
          "paperMode": "black_tag",
          "paperWidthPx": 1648,
          "renderWidthPx": 1648
        },
        {
          "key": "luck_a4_folder_a4",
          "label": "A4 sheet",
          "paperMode": "folder",
          "paperWidthPx": 1616,
          "renderWidthPx": 1616,
          "renderHeightPx": 2300,
          "nominalWidthMm": 210,
          "standardFormat": "a4"
        },
        {
          "key": "luck_a4_folder_a5",
          "label": "A5 sheet",
          "paperMode": "folder",
          "paperWidthPx": 1108,
          "renderWidthPx": 1108,
          "renderHeightPx": 1616,
          "nominalWidthMm": 148,
          "standardFormat": "a5"
        },
        {
          "key": "luck_a4_folder_letter",
          "label": "Letter sheet",
          "paperMode": "folder",
          "paperWidthPx": 1648,
          "renderWidthPx": 1648,
          "renderHeightPx": 2160,
          "nominalWidthMm": 216,
          "standardFormat": "letter"
        },
        {
          "key": "luck_a4_folder_legal",
          "label": "Legal sheet",
          "paperMode": "folder",
          "paperWidthPx": 1648,
          "renderWidthPx": 1648,
          "renderHeightPx": 2768,
          "nominalWidthMm": 216,
          "standardFormat": "legal"
        },
        {
          "key": "tattoo_1648r",
          "label": "Tattoo",
          "paperMode": "tattoo",
          "paperWidthPx": 1648,
          "renderWidthPx": 1648
        }
      ]
    }
  },
  {
    "modelKey": "luck_apa40",
    "profileKey": "luck_lujiang_a4",
    "family": "luck_normal_a4",
    "variant": "lujiang_a4",
    "originIds": [
      "com.dingdang.newprint"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "prefixes": [
          "APA40_",
          "APA42_",
          "APA43_"
        ]
      }
    ],
    "useSpp": true,
    "dpi": 203,
    "widthDots": 1648,
    "canPrintLabel": false,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 300,
        "delayMs": 4
      },
      "imageEncoding": "luck_normal_compressed",
      "postPrintFeedCount": 2,
      "paperPresets": [
        {
          "key": "luck_a4_roll_216mm",
          "label": "216 mm roll",
          "paperMode": "plain",
          "paperWidthPx": 1648,
          "renderWidthPx": 1648,
          "nominalWidthMm": 216
        },
        {
          "key": "luck_a4_roll_56mm",
          "label": "56 mm roll",
          "paperMode": "plain",
          "paperWidthPx": 432,
          "renderWidthPx": 432,
          "nominalWidthMm": 56
        },
        {
          "key": "luck_a4_roll_77mm",
          "label": "77 mm roll",
          "paperMode": "plain",
          "paperWidthPx": 591,
          "renderWidthPx": 591,
          "nominalWidthMm": 77
        },
        {
          "key": "luck_a4_roll_107mm",
          "label": "107 mm roll",
          "paperMode": "plain",
          "paperWidthPx": 832,
          "renderWidthPx": 832,
          "nominalWidthMm": 107
        },
        {
          "key": "luck_a4_roll_148mm",
          "label": "148 mm roll",
          "paperMode": "plain",
          "paperWidthPx": 1184,
          "renderWidthPx": 1184,
          "nominalWidthMm": 148
        },
        {
          "key": "luck_a4_roll_210mm",
          "label": "210 mm roll",
          "paperMode": "plain",
          "paperWidthPx": 1616,
          "renderWidthPx": 1616,
          "nominalWidthMm": 210
        },
        {
          "key": "tag_1648r",
          "label": "Tag",
          "paperMode": "tag",
          "paperWidthPx": 1648,
          "renderWidthPx": 1648
        },
        {
          "key": "blacktag_1648r",
          "label": "Black mark",
          "paperMode": "black_tag",
          "paperWidthPx": 1648,
          "renderWidthPx": 1648
        },
        {
          "key": "luck_a4_folder_a4",
          "label": "A4 sheet",
          "paperMode": "folder",
          "paperWidthPx": 1616,
          "renderWidthPx": 1616,
          "renderHeightPx": 2300,
          "nominalWidthMm": 210,
          "standardFormat": "a4"
        },
        {
          "key": "luck_a4_folder_a5",
          "label": "A5 sheet",
          "paperMode": "folder",
          "paperWidthPx": 1108,
          "renderWidthPx": 1108,
          "renderHeightPx": 1616,
          "nominalWidthMm": 148,
          "standardFormat": "a5"
        },
        {
          "key": "luck_a4_folder_letter",
          "label": "Letter sheet",
          "paperMode": "folder",
          "paperWidthPx": 1648,
          "renderWidthPx": 1648,
          "renderHeightPx": 2160,
          "nominalWidthMm": 216,
          "standardFormat": "letter"
        },
        {
          "key": "luck_a4_folder_legal",
          "label": "Legal sheet",
          "paperMode": "folder",
          "paperWidthPx": 1648,
          "renderWidthPx": 1648,
          "renderHeightPx": 2768,
          "nominalWidthMm": 216,
          "standardFormat": "legal"
        },
        {
          "key": "tattoo_1648r",
          "label": "Tattoo",
          "paperMode": "tattoo",
          "paperWidthPx": 1648,
          "renderWidthPx": 1648
        }
      ]
    }
  },
  {
    "modelKey": "luck_apa41",
    "profileKey": "luck_apa41",
    "family": "luck_normal_a4",
    "variant": "lujiang_a4",
    "originIds": [
      "com.dingdang.newprint"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "prefixes": [
          "APA41_"
        ]
      }
    ],
    "useSpp": true,
    "dpi": 203,
    "widthDots": 1648,
    "canPrintLabel": false,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 300,
        "delayMs": 4
      },
      "imageEncoding": "luck_normal_compressed",
      "postPrintFeedCount": 2,
      "paperPresets": [
        {
          "key": "luck_a4_roll_216mm",
          "label": "216 mm roll",
          "paperMode": "plain",
          "paperWidthPx": 1648,
          "renderWidthPx": 1648,
          "nominalWidthMm": 216
        },
        {
          "key": "luck_a4_roll_56mm",
          "label": "56 mm roll",
          "paperMode": "plain",
          "paperWidthPx": 432,
          "renderWidthPx": 432,
          "nominalWidthMm": 56
        },
        {
          "key": "luck_a4_roll_77mm",
          "label": "77 mm roll",
          "paperMode": "plain",
          "paperWidthPx": 591,
          "renderWidthPx": 591,
          "nominalWidthMm": 77
        },
        {
          "key": "luck_a4_roll_107mm",
          "label": "107 mm roll",
          "paperMode": "plain",
          "paperWidthPx": 832,
          "renderWidthPx": 832,
          "nominalWidthMm": 107
        },
        {
          "key": "luck_a4_roll_148mm",
          "label": "148 mm roll",
          "paperMode": "plain",
          "paperWidthPx": 1184,
          "renderWidthPx": 1184,
          "nominalWidthMm": 148
        },
        {
          "key": "luck_a4_roll_210mm",
          "label": "210 mm roll",
          "paperMode": "plain",
          "paperWidthPx": 1616,
          "renderWidthPx": 1616,
          "nominalWidthMm": 210
        },
        {
          "key": "tag_1648r",
          "label": "Tag",
          "paperMode": "tag",
          "paperWidthPx": 1648,
          "renderWidthPx": 1648
        },
        {
          "key": "blacktag_1648r",
          "label": "Black mark",
          "paperMode": "black_tag",
          "paperWidthPx": 1648,
          "renderWidthPx": 1648
        },
        {
          "key": "luck_a4_folder_a4",
          "label": "A4 sheet",
          "paperMode": "folder",
          "paperWidthPx": 1616,
          "renderWidthPx": 1616,
          "renderHeightPx": 2300,
          "nominalWidthMm": 210,
          "standardFormat": "a4"
        },
        {
          "key": "luck_a4_folder_a5",
          "label": "A5 sheet",
          "paperMode": "folder",
          "paperWidthPx": 1108,
          "renderWidthPx": 1108,
          "renderHeightPx": 1616,
          "nominalWidthMm": 148,
          "standardFormat": "a5"
        },
        {
          "key": "luck_a4_folder_letter",
          "label": "Letter sheet",
          "paperMode": "folder",
          "paperWidthPx": 1648,
          "renderWidthPx": 1648,
          "renderHeightPx": 2160,
          "nominalWidthMm": 216,
          "standardFormat": "letter"
        },
        {
          "key": "luck_a4_folder_legal",
          "label": "Legal sheet",
          "paperMode": "folder",
          "paperWidthPx": 1648,
          "renderWidthPx": 1648,
          "renderHeightPx": 2768,
          "nominalWidthMm": 216,
          "standardFormat": "legal"
        },
        {
          "key": "tattoo_1648r",
          "label": "Tattoo",
          "paperMode": "tattoo",
          "paperWidthPx": 1648,
          "renderWidthPx": 1648
        }
      ]
    }
  },
  {
    "modelKey": "luck_a49h",
    "profileKey": "luck_a49h",
    "family": "luck_normal_a4",
    "variant": "a49h",
    "originIds": [
      "com.dingdang.newprint"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "prefixes": [
          "APA49H_"
        ]
      }
    ],
    "useSpp": true,
    "dpi": 300,
    "widthDots": 2496,
    "canPrintLabel": false,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 300,
        "delayMs": 4
      },
      "imageEncoding": "luck_normal_compressed",
      "postPrintFeedCount": 2,
      "paperPresets": [
        {
          "key": "luck_a4_roll_216mm_300dpi",
          "label": "216 mm roll",
          "paperMode": "plain",
          "paperWidthPx": 2496,
          "renderWidthPx": 2496,
          "nominalWidthMm": 216
        },
        {
          "key": "luck_a4_roll_56mm_300dpi",
          "label": "56 mm roll",
          "paperMode": "plain",
          "paperWidthPx": 648,
          "renderWidthPx": 648,
          "nominalWidthMm": 56
        },
        {
          "key": "luck_a4_roll_77mm_300dpi",
          "label": "77 mm roll",
          "paperMode": "plain",
          "paperWidthPx": 887,
          "renderWidthPx": 887,
          "nominalWidthMm": 77
        },
        {
          "key": "luck_a4_roll_107mm_300dpi",
          "label": "107 mm roll",
          "paperMode": "plain",
          "paperWidthPx": 1248,
          "renderWidthPx": 1248,
          "nominalWidthMm": 107
        },
        {
          "key": "luck_a4_roll_148mm_300dpi",
          "label": "148 mm roll",
          "paperMode": "plain",
          "paperWidthPx": 1776,
          "renderWidthPx": 1776,
          "nominalWidthMm": 148
        },
        {
          "key": "luck_a4_roll_210mm_300dpi",
          "label": "210 mm roll",
          "paperMode": "plain",
          "paperWidthPx": 2400,
          "renderWidthPx": 2400,
          "nominalWidthMm": 210
        },
        {
          "key": "tag_2496r",
          "label": "Tag",
          "paperMode": "tag",
          "paperWidthPx": 2496,
          "renderWidthPx": 2496
        },
        {
          "key": "blacktag_2496r",
          "label": "Black tag",
          "paperMode": "black_tag",
          "paperWidthPx": 2496,
          "renderWidthPx": 2496
        },
        {
          "key": "luck_a4_folder_a4_300dpi",
          "label": "A4 sheet",
          "paperMode": "folder",
          "paperWidthPx": 2400,
          "renderWidthPx": 2400,
          "renderHeightPx": 3480,
          "nominalWidthMm": 210,
          "standardFormat": "a4"
        },
        {
          "key": "luck_a4_folder_a5_300dpi",
          "label": "A5 sheet",
          "paperMode": "folder",
          "paperWidthPx": 1692,
          "renderWidthPx": 1692,
          "renderHeightPx": 2400,
          "nominalWidthMm": 148,
          "standardFormat": "a5"
        },
        {
          "key": "luck_a4_folder_letter_300dpi",
          "label": "Letter sheet",
          "paperMode": "folder",
          "paperWidthPx": 2496,
          "renderWidthPx": 2496,
          "renderHeightPx": 3240,
          "nominalWidthMm": 216,
          "standardFormat": "letter"
        },
        {
          "key": "luck_a4_folder_legal_300dpi",
          "label": "Legal sheet",
          "paperMode": "folder",
          "paperWidthPx": 2496,
          "renderWidthPx": 2496,
          "renderHeightPx": 4152,
          "nominalWidthMm": 216,
          "standardFormat": "legal"
        },
        {
          "key": "tattoo_2496r",
          "label": "Tattoo",
          "paperMode": "tattoo",
          "paperWidthPx": 2496,
          "renderWidthPx": 2496
        }
      ]
    }
  },
  {
    "modelKey": "luck_itp05",
    "profileKey": "luck_a4_compressed_tattoo",
    "family": "luck_normal_a4",
    "variant": "a4_tattoo_64",
    "originIds": [
      "com.dingdang.newprint"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "prefixes": [
          "ITP05_"
        ],
        "marketingNames": [
          "ITP05H",
          "DYA46"
        ]
      },
      {
        "prefixes": [
          "DP_ITP05_",
          "TPA46_",
          "DP_A4_",
          "DP-A4_",
          "DP_8038_"
        ]
      }
    ],
    "useSpp": true,
    "dpi": 203,
    "widthDots": 1648,
    "canPrintLabel": false,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 300,
        "delayMs": 4
      },
      "imageEncoding": "luck_normal_compressed",
      "postPrintFeedCount": 2,
      "paperPresets": [
        {
          "key": "luck_a4_roll_216mm",
          "label": "216 mm roll",
          "paperMode": "plain",
          "paperWidthPx": 1648,
          "renderWidthPx": 1648,
          "nominalWidthMm": 216
        },
        {
          "key": "luck_a4_roll_56mm",
          "label": "56 mm roll",
          "paperMode": "plain",
          "paperWidthPx": 432,
          "renderWidthPx": 432,
          "nominalWidthMm": 56
        },
        {
          "key": "luck_a4_roll_77mm",
          "label": "77 mm roll",
          "paperMode": "plain",
          "paperWidthPx": 591,
          "renderWidthPx": 591,
          "nominalWidthMm": 77
        },
        {
          "key": "luck_a4_roll_107mm",
          "label": "107 mm roll",
          "paperMode": "plain",
          "paperWidthPx": 832,
          "renderWidthPx": 832,
          "nominalWidthMm": 107
        },
        {
          "key": "luck_a4_roll_148mm",
          "label": "148 mm roll",
          "paperMode": "plain",
          "paperWidthPx": 1184,
          "renderWidthPx": 1184,
          "nominalWidthMm": 148
        },
        {
          "key": "luck_a4_roll_210mm",
          "label": "210 mm roll",
          "paperMode": "plain",
          "paperWidthPx": 1616,
          "renderWidthPx": 1616,
          "nominalWidthMm": 210
        },
        {
          "key": "tag_1648r",
          "label": "Tag",
          "paperMode": "tag",
          "paperWidthPx": 1648,
          "renderWidthPx": 1648
        },
        {
          "key": "blacktag_1648r",
          "label": "Black mark",
          "paperMode": "black_tag",
          "paperWidthPx": 1648,
          "renderWidthPx": 1648
        },
        {
          "key": "luck_a4_folder_a4",
          "label": "A4 sheet",
          "paperMode": "folder",
          "paperWidthPx": 1616,
          "renderWidthPx": 1616,
          "renderHeightPx": 2300,
          "nominalWidthMm": 210,
          "standardFormat": "a4"
        },
        {
          "key": "luck_a4_folder_a5",
          "label": "A5 sheet",
          "paperMode": "folder",
          "paperWidthPx": 1108,
          "renderWidthPx": 1108,
          "renderHeightPx": 1616,
          "nominalWidthMm": 148,
          "standardFormat": "a5"
        },
        {
          "key": "luck_a4_folder_letter",
          "label": "Letter sheet",
          "paperMode": "folder",
          "paperWidthPx": 1648,
          "renderWidthPx": 1648,
          "renderHeightPx": 2160,
          "nominalWidthMm": 216,
          "standardFormat": "letter"
        },
        {
          "key": "luck_a4_folder_legal",
          "label": "Legal sheet",
          "paperMode": "folder",
          "paperWidthPx": 1648,
          "renderWidthPx": 1648,
          "renderHeightPx": 2768,
          "nominalWidthMm": 216,
          "standardFormat": "legal"
        },
        {
          "key": "tattoo_1648r",
          "label": "Tattoo",
          "paperMode": "tattoo",
          "paperWidthPx": 1648,
          "renderWidthPx": 1648
        }
      ]
    }
  },
  {
    "modelKey": "luck_itp06",
    "profileKey": "luck_a4_compressed_tattoo_96_dense",
    "family": "luck_normal_a4",
    "variant": "a4_tattoo_64_endline96",
    "originIds": [
      "com.dingdang.newprint"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "prefixes": [
          "ITP06_"
        ],
        "marketingNames": [
          "DYA49"
        ]
      },
      {
        "prefixes": [
          "DP_ITP06_",
          "TPA46Pro_"
        ]
      }
    ],
    "useSpp": true,
    "dpi": 203,
    "widthDots": 1648,
    "canPrintLabel": false,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 300,
        "delayMs": 4
      },
      "imageEncoding": "luck_normal_compressed",
      "postPrintFeedCount": 2,
      "paperPresets": [
        {
          "key": "luck_a4_roll_216mm",
          "label": "216 mm roll",
          "paperMode": "plain",
          "paperWidthPx": 1648,
          "renderWidthPx": 1648,
          "nominalWidthMm": 216
        },
        {
          "key": "luck_a4_roll_56mm",
          "label": "56 mm roll",
          "paperMode": "plain",
          "paperWidthPx": 432,
          "renderWidthPx": 432,
          "nominalWidthMm": 56
        },
        {
          "key": "luck_a4_roll_77mm",
          "label": "77 mm roll",
          "paperMode": "plain",
          "paperWidthPx": 591,
          "renderWidthPx": 591,
          "nominalWidthMm": 77
        },
        {
          "key": "luck_a4_roll_107mm",
          "label": "107 mm roll",
          "paperMode": "plain",
          "paperWidthPx": 832,
          "renderWidthPx": 832,
          "nominalWidthMm": 107
        },
        {
          "key": "luck_a4_roll_148mm",
          "label": "148 mm roll",
          "paperMode": "plain",
          "paperWidthPx": 1184,
          "renderWidthPx": 1184,
          "nominalWidthMm": 148
        },
        {
          "key": "luck_a4_roll_210mm",
          "label": "210 mm roll",
          "paperMode": "plain",
          "paperWidthPx": 1616,
          "renderWidthPx": 1616,
          "nominalWidthMm": 210
        },
        {
          "key": "tag_1648r",
          "label": "Tag",
          "paperMode": "tag",
          "paperWidthPx": 1648,
          "renderWidthPx": 1648
        },
        {
          "key": "blacktag_1648r",
          "label": "Black mark",
          "paperMode": "black_tag",
          "paperWidthPx": 1648,
          "renderWidthPx": 1648
        },
        {
          "key": "luck_a4_folder_a4",
          "label": "A4 sheet",
          "paperMode": "folder",
          "paperWidthPx": 1616,
          "renderWidthPx": 1616,
          "renderHeightPx": 2300,
          "nominalWidthMm": 210,
          "standardFormat": "a4"
        },
        {
          "key": "luck_a4_folder_a5",
          "label": "A5 sheet",
          "paperMode": "folder",
          "paperWidthPx": 1108,
          "renderWidthPx": 1108,
          "renderHeightPx": 1616,
          "nominalWidthMm": 148,
          "standardFormat": "a5"
        },
        {
          "key": "luck_a4_folder_letter",
          "label": "Letter sheet",
          "paperMode": "folder",
          "paperWidthPx": 1648,
          "renderWidthPx": 1648,
          "renderHeightPx": 2160,
          "nominalWidthMm": 216,
          "standardFormat": "letter"
        },
        {
          "key": "luck_a4_folder_legal",
          "label": "Legal sheet",
          "paperMode": "folder",
          "paperWidthPx": 1648,
          "renderWidthPx": 1648,
          "renderHeightPx": 2768,
          "nominalWidthMm": 216,
          "standardFormat": "legal"
        },
        {
          "key": "tattoo_1648r",
          "label": "Tattoo",
          "paperMode": "tattoo",
          "paperWidthPx": 1648,
          "renderWidthPx": 1648
        }
      ]
    }
  },
  {
    "modelKey": "luck_apa46y",
    "profileKey": "luck_a4_compressed_tattoo_96",
    "family": "luck_normal_a4",
    "variant": "a4_tattoo_64_endline96",
    "originIds": [
      "com.dingdang.newprint"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "prefixes": [
          "APA46Y_"
        ]
      }
    ],
    "useSpp": true,
    "dpi": 203,
    "widthDots": 1648,
    "canPrintLabel": false,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 300,
        "delayMs": 4
      },
      "imageEncoding": "luck_normal_compressed",
      "postPrintFeedCount": 2,
      "paperPresets": [
        {
          "key": "luck_a4_roll_216mm",
          "label": "216 mm roll",
          "paperMode": "plain",
          "paperWidthPx": 1648,
          "renderWidthPx": 1648,
          "nominalWidthMm": 216
        },
        {
          "key": "luck_a4_roll_56mm",
          "label": "56 mm roll",
          "paperMode": "plain",
          "paperWidthPx": 432,
          "renderWidthPx": 432,
          "nominalWidthMm": 56
        },
        {
          "key": "luck_a4_roll_77mm",
          "label": "77 mm roll",
          "paperMode": "plain",
          "paperWidthPx": 591,
          "renderWidthPx": 591,
          "nominalWidthMm": 77
        },
        {
          "key": "luck_a4_roll_107mm",
          "label": "107 mm roll",
          "paperMode": "plain",
          "paperWidthPx": 832,
          "renderWidthPx": 832,
          "nominalWidthMm": 107
        },
        {
          "key": "luck_a4_roll_148mm",
          "label": "148 mm roll",
          "paperMode": "plain",
          "paperWidthPx": 1184,
          "renderWidthPx": 1184,
          "nominalWidthMm": 148
        },
        {
          "key": "luck_a4_roll_210mm",
          "label": "210 mm roll",
          "paperMode": "plain",
          "paperWidthPx": 1616,
          "renderWidthPx": 1616,
          "nominalWidthMm": 210
        },
        {
          "key": "tag_1648r",
          "label": "Tag",
          "paperMode": "tag",
          "paperWidthPx": 1648,
          "renderWidthPx": 1648
        },
        {
          "key": "blacktag_1648r",
          "label": "Black mark",
          "paperMode": "black_tag",
          "paperWidthPx": 1648,
          "renderWidthPx": 1648
        },
        {
          "key": "luck_a4_folder_a4",
          "label": "A4 sheet",
          "paperMode": "folder",
          "paperWidthPx": 1616,
          "renderWidthPx": 1616,
          "renderHeightPx": 2300,
          "nominalWidthMm": 210,
          "standardFormat": "a4"
        },
        {
          "key": "luck_a4_folder_a5",
          "label": "A5 sheet",
          "paperMode": "folder",
          "paperWidthPx": 1108,
          "renderWidthPx": 1108,
          "renderHeightPx": 1616,
          "nominalWidthMm": 148,
          "standardFormat": "a5"
        },
        {
          "key": "luck_a4_folder_letter",
          "label": "Letter sheet",
          "paperMode": "folder",
          "paperWidthPx": 1648,
          "renderWidthPx": 1648,
          "renderHeightPx": 2160,
          "nominalWidthMm": 216,
          "standardFormat": "letter"
        },
        {
          "key": "luck_a4_folder_legal",
          "label": "Legal sheet",
          "paperMode": "folder",
          "paperWidthPx": 1648,
          "renderWidthPx": 1648,
          "renderHeightPx": 2768,
          "nominalWidthMm": 216,
          "standardFormat": "legal"
        },
        {
          "key": "tattoo_1648r",
          "label": "Tattoo",
          "paperMode": "tattoo",
          "paperWidthPx": 1648,
          "renderWidthPx": 1648
        },
        {
          "key": "luck_label_20x10_160r_203dpi",
          "label": "20 × 10 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 160,
          "renderWidthPx": 152,
          "renderHeightPx": 80,
          "rasterWidthPx": 160,
          "rasterHeightPx": 80,
          "paperHeightPx": 80,
          "nominalWidthMm": 20,
          "nominalHeightMm": 10
        },
        {
          "key": "luck_label_25x15_200r_203dpi",
          "label": "25 × 15 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 200,
          "renderWidthPx": 190,
          "renderHeightPx": 120,
          "rasterWidthPx": 200,
          "rasterHeightPx": 120,
          "paperHeightPx": 120,
          "nominalWidthMm": 25,
          "nominalHeightMm": 15
        },
        {
          "key": "luck_label_30x15_240r_203dpi",
          "label": "30 × 15 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 240,
          "renderWidthPx": 228,
          "renderHeightPx": 120,
          "rasterWidthPx": 240,
          "rasterHeightPx": 120,
          "paperHeightPx": 120,
          "nominalWidthMm": 30,
          "nominalHeightMm": 15
        },
        {
          "key": "luck_label_30x20_240r_203dpi",
          "label": "30 × 20 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 240,
          "renderWidthPx": 228,
          "renderHeightPx": 160,
          "rasterWidthPx": 240,
          "rasterHeightPx": 160,
          "paperHeightPx": 160,
          "nominalWidthMm": 30,
          "nominalHeightMm": 20
        },
        {
          "key": "luck_label_30x30_240r_203dpi",
          "label": "30 × 30 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 240,
          "renderWidthPx": 228,
          "renderHeightPx": 240,
          "rasterWidthPx": 240,
          "rasterHeightPx": 240,
          "paperHeightPx": 240,
          "nominalWidthMm": 30,
          "nominalHeightMm": 30
        },
        {
          "key": "luck_label_40x20_320r_203dpi",
          "label": "40 × 20 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 320,
          "renderWidthPx": 304,
          "renderHeightPx": 160,
          "rasterWidthPx": 320,
          "rasterHeightPx": 160,
          "paperHeightPx": 160,
          "nominalWidthMm": 40,
          "nominalHeightMm": 20
        },
        {
          "key": "luck_label_40x30_320r_203dpi",
          "label": "40 × 30 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 320,
          "renderWidthPx": 304,
          "renderHeightPx": 240,
          "rasterWidthPx": 320,
          "rasterHeightPx": 240,
          "paperHeightPx": 240,
          "nominalWidthMm": 40,
          "nominalHeightMm": 30
        },
        {
          "key": "luck_label_40x40_320r_203dpi",
          "label": "40 × 40 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 320,
          "renderWidthPx": 304,
          "renderHeightPx": 320,
          "rasterWidthPx": 320,
          "rasterHeightPx": 320,
          "paperHeightPx": 320,
          "nominalWidthMm": 40,
          "nominalHeightMm": 40
        },
        {
          "key": "luck_label_40x60_320r_203dpi",
          "label": "40 × 60 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 320,
          "renderWidthPx": 304,
          "renderHeightPx": 480,
          "rasterWidthPx": 320,
          "rasterHeightPx": 480,
          "paperHeightPx": 480,
          "nominalWidthMm": 40,
          "nominalHeightMm": 60
        },
        {
          "key": "luck_label_40x80_320r_203dpi",
          "label": "40 × 80 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 320,
          "renderWidthPx": 304,
          "renderHeightPx": 640,
          "rasterWidthPx": 320,
          "rasterHeightPx": 640,
          "paperHeightPx": 640,
          "nominalWidthMm": 40,
          "nominalHeightMm": 80
        },
        {
          "key": "luck_label_45x57_360r_203dpi",
          "label": "45 × 57 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 360,
          "renderWidthPx": 342,
          "renderHeightPx": 456,
          "rasterWidthPx": 360,
          "rasterHeightPx": 456,
          "paperHeightPx": 456,
          "nominalWidthMm": 45,
          "nominalHeightMm": 57
        },
        {
          "key": "luck_label_50x15_400r_203dpi",
          "label": "50 × 15 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 400,
          "renderWidthPx": 380,
          "renderHeightPx": 120,
          "rasterWidthPx": 400,
          "rasterHeightPx": 120,
          "paperHeightPx": 120,
          "nominalWidthMm": 50,
          "nominalHeightMm": 15
        },
        {
          "key": "luck_label_50x20_400r_203dpi",
          "label": "50 × 20 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 400,
          "renderWidthPx": 380,
          "renderHeightPx": 160,
          "rasterWidthPx": 400,
          "rasterHeightPx": 160,
          "paperHeightPx": 160,
          "nominalWidthMm": 50,
          "nominalHeightMm": 20
        },
        {
          "key": "luck_label_50x30_400r_203dpi",
          "label": "50 × 30 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 400,
          "renderWidthPx": 380,
          "renderHeightPx": 240,
          "rasterWidthPx": 400,
          "rasterHeightPx": 240,
          "paperHeightPx": 240,
          "nominalWidthMm": 50,
          "nominalHeightMm": 30
        },
        {
          "key": "luck_label_50x40_400r_203dpi",
          "label": "50 × 40 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 400,
          "renderWidthPx": 380,
          "renderHeightPx": 320,
          "rasterWidthPx": 400,
          "rasterHeightPx": 320,
          "paperHeightPx": 320,
          "nominalWidthMm": 50,
          "nominalHeightMm": 40
        },
        {
          "key": "luck_label_50x50_400r_203dpi",
          "label": "50 × 50 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 400,
          "renderWidthPx": 380,
          "renderHeightPx": 400,
          "rasterWidthPx": 400,
          "rasterHeightPx": 400,
          "paperHeightPx": 400,
          "nominalWidthMm": 50,
          "nominalHeightMm": 50
        },
        {
          "key": "luck_label_50x70_400r_203dpi",
          "label": "50 × 70 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 400,
          "renderWidthPx": 380,
          "renderHeightPx": 560,
          "rasterWidthPx": 400,
          "rasterHeightPx": 560,
          "paperHeightPx": 560,
          "nominalWidthMm": 50,
          "nominalHeightMm": 70
        },
        {
          "key": "luck_label_50x80_400r_203dpi",
          "label": "50 × 80 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 400,
          "renderWidthPx": 380,
          "renderHeightPx": 640,
          "rasterWidthPx": 400,
          "rasterHeightPx": 640,
          "paperHeightPx": 640,
          "nominalWidthMm": 50,
          "nominalHeightMm": 80
        }
      ]
    }
  },
  {
    "modelKey": "luck_apl86",
    "profileKey": "luck_apl86",
    "family": "luck_normal_a4",
    "variant": "apl86",
    "originIds": [
      "com.dingdang.newprint"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "prefixes": [
          "APL86_"
        ],
        "marketingNames": [
          "L86",
          "L86_Printer"
        ]
      }
    ],
    "useSpp": true,
    "dpi": 203,
    "widthDots": 1648,
    "canPrintLabel": false,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 300,
        "delayMs": 4
      },
      "imageEncoding": "luck_normal_compressed",
      "postPrintFeedCount": 2,
      "paperPresets": [
        {
          "key": "luck_a4_roll_216mm",
          "label": "216 mm roll",
          "paperMode": "plain",
          "paperWidthPx": 1648,
          "renderWidthPx": 1648,
          "nominalWidthMm": 216
        },
        {
          "key": "luck_a4_roll_56mm",
          "label": "56 mm roll",
          "paperMode": "plain",
          "paperWidthPx": 432,
          "renderWidthPx": 432,
          "nominalWidthMm": 56
        },
        {
          "key": "luck_a4_roll_77mm",
          "label": "77 mm roll",
          "paperMode": "plain",
          "paperWidthPx": 591,
          "renderWidthPx": 591,
          "nominalWidthMm": 77
        },
        {
          "key": "luck_a4_roll_107mm",
          "label": "107 mm roll",
          "paperMode": "plain",
          "paperWidthPx": 832,
          "renderWidthPx": 832,
          "nominalWidthMm": 107
        },
        {
          "key": "luck_a4_roll_148mm",
          "label": "148 mm roll",
          "paperMode": "plain",
          "paperWidthPx": 1184,
          "renderWidthPx": 1184,
          "nominalWidthMm": 148
        },
        {
          "key": "luck_a4_roll_210mm",
          "label": "210 mm roll",
          "paperMode": "plain",
          "paperWidthPx": 1616,
          "renderWidthPx": 1616,
          "nominalWidthMm": 210
        },
        {
          "key": "tag_1648r",
          "label": "Tag",
          "paperMode": "tag",
          "paperWidthPx": 1648,
          "renderWidthPx": 1648
        },
        {
          "key": "blacktag_1648r",
          "label": "Black mark",
          "paperMode": "black_tag",
          "paperWidthPx": 1648,
          "renderWidthPx": 1648
        },
        {
          "key": "luck_a4_folder_a4",
          "label": "A4 sheet",
          "paperMode": "folder",
          "paperWidthPx": 1616,
          "renderWidthPx": 1616,
          "renderHeightPx": 2300,
          "nominalWidthMm": 210,
          "standardFormat": "a4"
        },
        {
          "key": "luck_a4_folder_a5",
          "label": "A5 sheet",
          "paperMode": "folder",
          "paperWidthPx": 1108,
          "renderWidthPx": 1108,
          "renderHeightPx": 1616,
          "nominalWidthMm": 148,
          "standardFormat": "a5"
        },
        {
          "key": "luck_a4_folder_letter",
          "label": "Letter sheet",
          "paperMode": "folder",
          "paperWidthPx": 1648,
          "renderWidthPx": 1648,
          "renderHeightPx": 2160,
          "nominalWidthMm": 216,
          "standardFormat": "letter"
        },
        {
          "key": "luck_a4_folder_legal",
          "label": "Legal sheet",
          "paperMode": "folder",
          "paperWidthPx": 1648,
          "renderWidthPx": 1648,
          "renderHeightPx": 2768,
          "nominalWidthMm": 216,
          "standardFormat": "legal"
        },
        {
          "key": "tattoo_1648r",
          "label": "Tattoo",
          "paperMode": "tattoo",
          "paperWidthPx": 1648,
          "renderWidthPx": 1648
        },
        {
          "key": "luck_label_20x10_160r_203dpi",
          "label": "20 × 10 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 160,
          "renderWidthPx": 152,
          "renderHeightPx": 80,
          "rasterWidthPx": 160,
          "rasterHeightPx": 80,
          "paperHeightPx": 80,
          "nominalWidthMm": 20,
          "nominalHeightMm": 10
        },
        {
          "key": "luck_label_25x15_200r_203dpi",
          "label": "25 × 15 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 200,
          "renderWidthPx": 190,
          "renderHeightPx": 120,
          "rasterWidthPx": 200,
          "rasterHeightPx": 120,
          "paperHeightPx": 120,
          "nominalWidthMm": 25,
          "nominalHeightMm": 15
        },
        {
          "key": "luck_label_30x15_240r_203dpi",
          "label": "30 × 15 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 240,
          "renderWidthPx": 228,
          "renderHeightPx": 120,
          "rasterWidthPx": 240,
          "rasterHeightPx": 120,
          "paperHeightPx": 120,
          "nominalWidthMm": 30,
          "nominalHeightMm": 15
        },
        {
          "key": "luck_label_30x20_240r_203dpi",
          "label": "30 × 20 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 240,
          "renderWidthPx": 228,
          "renderHeightPx": 160,
          "rasterWidthPx": 240,
          "rasterHeightPx": 160,
          "paperHeightPx": 160,
          "nominalWidthMm": 30,
          "nominalHeightMm": 20
        },
        {
          "key": "luck_label_30x30_240r_203dpi",
          "label": "30 × 30 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 240,
          "renderWidthPx": 228,
          "renderHeightPx": 240,
          "rasterWidthPx": 240,
          "rasterHeightPx": 240,
          "paperHeightPx": 240,
          "nominalWidthMm": 30,
          "nominalHeightMm": 30
        },
        {
          "key": "luck_label_40x20_320r_203dpi",
          "label": "40 × 20 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 320,
          "renderWidthPx": 304,
          "renderHeightPx": 160,
          "rasterWidthPx": 320,
          "rasterHeightPx": 160,
          "paperHeightPx": 160,
          "nominalWidthMm": 40,
          "nominalHeightMm": 20
        },
        {
          "key": "luck_label_40x30_320r_203dpi",
          "label": "40 × 30 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 320,
          "renderWidthPx": 304,
          "renderHeightPx": 240,
          "rasterWidthPx": 320,
          "rasterHeightPx": 240,
          "paperHeightPx": 240,
          "nominalWidthMm": 40,
          "nominalHeightMm": 30
        },
        {
          "key": "luck_label_40x40_320r_203dpi",
          "label": "40 × 40 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 320,
          "renderWidthPx": 304,
          "renderHeightPx": 320,
          "rasterWidthPx": 320,
          "rasterHeightPx": 320,
          "paperHeightPx": 320,
          "nominalWidthMm": 40,
          "nominalHeightMm": 40
        },
        {
          "key": "luck_label_40x60_320r_203dpi",
          "label": "40 × 60 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 320,
          "renderWidthPx": 304,
          "renderHeightPx": 480,
          "rasterWidthPx": 320,
          "rasterHeightPx": 480,
          "paperHeightPx": 480,
          "nominalWidthMm": 40,
          "nominalHeightMm": 60
        },
        {
          "key": "luck_label_40x80_320r_203dpi",
          "label": "40 × 80 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 320,
          "renderWidthPx": 304,
          "renderHeightPx": 640,
          "rasterWidthPx": 320,
          "rasterHeightPx": 640,
          "paperHeightPx": 640,
          "nominalWidthMm": 40,
          "nominalHeightMm": 80
        },
        {
          "key": "luck_label_45x57_360r_203dpi",
          "label": "45 × 57 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 360,
          "renderWidthPx": 342,
          "renderHeightPx": 456,
          "rasterWidthPx": 360,
          "rasterHeightPx": 456,
          "paperHeightPx": 456,
          "nominalWidthMm": 45,
          "nominalHeightMm": 57
        },
        {
          "key": "luck_label_50x15_400r_203dpi",
          "label": "50 × 15 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 400,
          "renderWidthPx": 380,
          "renderHeightPx": 120,
          "rasterWidthPx": 400,
          "rasterHeightPx": 120,
          "paperHeightPx": 120,
          "nominalWidthMm": 50,
          "nominalHeightMm": 15
        },
        {
          "key": "luck_label_50x20_400r_203dpi",
          "label": "50 × 20 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 400,
          "renderWidthPx": 380,
          "renderHeightPx": 160,
          "rasterWidthPx": 400,
          "rasterHeightPx": 160,
          "paperHeightPx": 160,
          "nominalWidthMm": 50,
          "nominalHeightMm": 20
        },
        {
          "key": "luck_label_50x30_400r_203dpi",
          "label": "50 × 30 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 400,
          "renderWidthPx": 380,
          "renderHeightPx": 240,
          "rasterWidthPx": 400,
          "rasterHeightPx": 240,
          "paperHeightPx": 240,
          "nominalWidthMm": 50,
          "nominalHeightMm": 30
        },
        {
          "key": "luck_label_50x40_400r_203dpi",
          "label": "50 × 40 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 400,
          "renderWidthPx": 380,
          "renderHeightPx": 320,
          "rasterWidthPx": 400,
          "rasterHeightPx": 320,
          "paperHeightPx": 320,
          "nominalWidthMm": 50,
          "nominalHeightMm": 40
        },
        {
          "key": "luck_label_50x50_400r_203dpi",
          "label": "50 × 50 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 400,
          "renderWidthPx": 380,
          "renderHeightPx": 400,
          "rasterWidthPx": 400,
          "rasterHeightPx": 400,
          "paperHeightPx": 400,
          "nominalWidthMm": 50,
          "nominalHeightMm": 50
        },
        {
          "key": "luck_label_50x70_400r_203dpi",
          "label": "50 × 70 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 400,
          "renderWidthPx": 380,
          "renderHeightPx": 560,
          "rasterWidthPx": 400,
          "rasterHeightPx": 560,
          "paperHeightPx": 560,
          "nominalWidthMm": 50,
          "nominalHeightMm": 70
        },
        {
          "key": "luck_label_50x80_400r_203dpi",
          "label": "50 × 80 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 400,
          "renderWidthPx": 380,
          "renderHeightPx": 640,
          "rasterWidthPx": 400,
          "rasterHeightPx": 640,
          "paperHeightPx": 640,
          "nominalWidthMm": 50,
          "nominalHeightMm": 80
        }
      ]
    }
  },
  {
    "modelKey": "luck_apl86h",
    "profileKey": "luck_apl86h",
    "family": "luck_normal_a4",
    "variant": "apl86",
    "originIds": [
      "com.dingdang.newprint"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "prefixes": [
          "APL86H_"
        ],
        "marketingNames": [
          "APL86HL",
          "L86H_Printer"
        ]
      }
    ],
    "useSpp": true,
    "dpi": 300,
    "widthDots": 2496,
    "canPrintLabel": false,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 300,
        "delayMs": 4
      },
      "imageEncoding": "luck_normal_compressed",
      "postPrintFeedCount": 2,
      "paperPresets": [
        {
          "key": "luck_a4_roll_216mm_300dpi",
          "label": "216 mm roll",
          "paperMode": "plain",
          "paperWidthPx": 2496,
          "renderWidthPx": 2496,
          "nominalWidthMm": 216
        },
        {
          "key": "luck_a4_roll_56mm_300dpi",
          "label": "56 mm roll",
          "paperMode": "plain",
          "paperWidthPx": 648,
          "renderWidthPx": 648,
          "nominalWidthMm": 56
        },
        {
          "key": "luck_a4_roll_77mm_300dpi",
          "label": "77 mm roll",
          "paperMode": "plain",
          "paperWidthPx": 887,
          "renderWidthPx": 887,
          "nominalWidthMm": 77
        },
        {
          "key": "luck_a4_roll_107mm_300dpi",
          "label": "107 mm roll",
          "paperMode": "plain",
          "paperWidthPx": 1248,
          "renderWidthPx": 1248,
          "nominalWidthMm": 107
        },
        {
          "key": "luck_a4_roll_148mm_300dpi",
          "label": "148 mm roll",
          "paperMode": "plain",
          "paperWidthPx": 1776,
          "renderWidthPx": 1776,
          "nominalWidthMm": 148
        },
        {
          "key": "luck_a4_roll_210mm_300dpi",
          "label": "210 mm roll",
          "paperMode": "plain",
          "paperWidthPx": 2400,
          "renderWidthPx": 2400,
          "nominalWidthMm": 210
        },
        {
          "key": "tag_2496r",
          "label": "Tag",
          "paperMode": "tag",
          "paperWidthPx": 2496,
          "renderWidthPx": 2496
        },
        {
          "key": "blacktag_2496r",
          "label": "Black tag",
          "paperMode": "black_tag",
          "paperWidthPx": 2496,
          "renderWidthPx": 2496
        },
        {
          "key": "luck_a4_folder_a4_300dpi",
          "label": "A4 sheet",
          "paperMode": "folder",
          "paperWidthPx": 2400,
          "renderWidthPx": 2400,
          "renderHeightPx": 3480,
          "nominalWidthMm": 210,
          "standardFormat": "a4"
        },
        {
          "key": "luck_a4_folder_a5_300dpi",
          "label": "A5 sheet",
          "paperMode": "folder",
          "paperWidthPx": 1692,
          "renderWidthPx": 1692,
          "renderHeightPx": 2400,
          "nominalWidthMm": 148,
          "standardFormat": "a5"
        },
        {
          "key": "luck_a4_folder_letter_300dpi",
          "label": "Letter sheet",
          "paperMode": "folder",
          "paperWidthPx": 2496,
          "renderWidthPx": 2496,
          "renderHeightPx": 3240,
          "nominalWidthMm": 216,
          "standardFormat": "letter"
        },
        {
          "key": "luck_a4_folder_legal_300dpi",
          "label": "Legal sheet",
          "paperMode": "folder",
          "paperWidthPx": 2496,
          "renderWidthPx": 2496,
          "renderHeightPx": 4152,
          "nominalWidthMm": 216,
          "standardFormat": "legal"
        },
        {
          "key": "tattoo_2496r",
          "label": "Tattoo",
          "paperMode": "tattoo",
          "paperWidthPx": 2496,
          "renderWidthPx": 2496
        },
        {
          "key": "luck_label_20x10_240r_300dpi",
          "label": "20 × 10 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 240,
          "renderWidthPx": 228,
          "renderHeightPx": 120,
          "rasterWidthPx": 240,
          "rasterHeightPx": 120,
          "paperHeightPx": 120,
          "nominalWidthMm": 20,
          "nominalHeightMm": 10
        },
        {
          "key": "luck_label_25x15_300r_300dpi",
          "label": "25 × 15 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 300,
          "renderWidthPx": 285,
          "renderHeightPx": 180,
          "rasterWidthPx": 300,
          "rasterHeightPx": 180,
          "paperHeightPx": 180,
          "nominalWidthMm": 25,
          "nominalHeightMm": 15
        },
        {
          "key": "luck_label_30x15_360r_300dpi",
          "label": "30 × 15 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 360,
          "renderWidthPx": 342,
          "renderHeightPx": 180,
          "rasterWidthPx": 360,
          "rasterHeightPx": 180,
          "paperHeightPx": 180,
          "nominalWidthMm": 30,
          "nominalHeightMm": 15
        },
        {
          "key": "luck_label_30x20_360r_300dpi",
          "label": "30 × 20 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 360,
          "renderWidthPx": 342,
          "renderHeightPx": 240,
          "rasterWidthPx": 360,
          "rasterHeightPx": 240,
          "paperHeightPx": 240,
          "nominalWidthMm": 30,
          "nominalHeightMm": 20
        },
        {
          "key": "luck_label_30x30_360r_300dpi",
          "label": "30 × 30 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 360,
          "renderWidthPx": 342,
          "renderHeightPx": 360,
          "rasterWidthPx": 360,
          "rasterHeightPx": 360,
          "paperHeightPx": 360,
          "nominalWidthMm": 30,
          "nominalHeightMm": 30
        },
        {
          "key": "luck_label_40x20_480r_300dpi",
          "label": "40 × 20 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 480,
          "renderWidthPx": 456,
          "renderHeightPx": 240,
          "rasterWidthPx": 480,
          "rasterHeightPx": 240,
          "paperHeightPx": 240,
          "nominalWidthMm": 40,
          "nominalHeightMm": 20
        },
        {
          "key": "luck_label_40x30_480r_300dpi",
          "label": "40 × 30 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 480,
          "renderWidthPx": 456,
          "renderHeightPx": 360,
          "rasterWidthPx": 480,
          "rasterHeightPx": 360,
          "paperHeightPx": 360,
          "nominalWidthMm": 40,
          "nominalHeightMm": 30
        },
        {
          "key": "luck_label_40x40_480r_300dpi",
          "label": "40 × 40 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 480,
          "renderWidthPx": 456,
          "renderHeightPx": 480,
          "rasterWidthPx": 480,
          "rasterHeightPx": 480,
          "paperHeightPx": 480,
          "nominalWidthMm": 40,
          "nominalHeightMm": 40
        },
        {
          "key": "luck_label_40x60_480r_300dpi",
          "label": "40 × 60 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 480,
          "renderWidthPx": 456,
          "renderHeightPx": 720,
          "rasterWidthPx": 480,
          "rasterHeightPx": 720,
          "paperHeightPx": 720,
          "nominalWidthMm": 40,
          "nominalHeightMm": 60
        },
        {
          "key": "luck_label_40x80_480r_300dpi",
          "label": "40 × 80 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 480,
          "renderWidthPx": 456,
          "renderHeightPx": 960,
          "rasterWidthPx": 480,
          "rasterHeightPx": 960,
          "paperHeightPx": 960,
          "nominalWidthMm": 40,
          "nominalHeightMm": 80
        },
        {
          "key": "luck_label_45x57_540r_300dpi",
          "label": "45 × 57 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 540,
          "renderWidthPx": 513,
          "renderHeightPx": 684,
          "rasterWidthPx": 540,
          "rasterHeightPx": 684,
          "paperHeightPx": 684,
          "nominalWidthMm": 45,
          "nominalHeightMm": 57
        },
        {
          "key": "luck_label_50x15_600r_300dpi",
          "label": "50 × 15 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 600,
          "renderWidthPx": 570,
          "renderHeightPx": 180,
          "rasterWidthPx": 600,
          "rasterHeightPx": 180,
          "paperHeightPx": 180,
          "nominalWidthMm": 50,
          "nominalHeightMm": 15
        },
        {
          "key": "luck_label_50x20_600r_300dpi",
          "label": "50 × 20 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 600,
          "renderWidthPx": 570,
          "renderHeightPx": 240,
          "rasterWidthPx": 600,
          "rasterHeightPx": 240,
          "paperHeightPx": 240,
          "nominalWidthMm": 50,
          "nominalHeightMm": 20
        },
        {
          "key": "luck_label_50x30_600r_300dpi",
          "label": "50 × 30 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 600,
          "renderWidthPx": 570,
          "renderHeightPx": 360,
          "rasterWidthPx": 600,
          "rasterHeightPx": 360,
          "paperHeightPx": 360,
          "nominalWidthMm": 50,
          "nominalHeightMm": 30
        },
        {
          "key": "luck_label_50x40_600r_300dpi",
          "label": "50 × 40 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 600,
          "renderWidthPx": 570,
          "renderHeightPx": 480,
          "rasterWidthPx": 600,
          "rasterHeightPx": 480,
          "paperHeightPx": 480,
          "nominalWidthMm": 50,
          "nominalHeightMm": 40
        },
        {
          "key": "luck_label_50x50_600r_300dpi",
          "label": "50 × 50 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 600,
          "renderWidthPx": 570,
          "renderHeightPx": 600,
          "rasterWidthPx": 600,
          "rasterHeightPx": 600,
          "paperHeightPx": 600,
          "nominalWidthMm": 50,
          "nominalHeightMm": 50
        },
        {
          "key": "luck_label_50x70_600r_300dpi",
          "label": "50 × 70 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 600,
          "renderWidthPx": 570,
          "renderHeightPx": 840,
          "rasterWidthPx": 600,
          "rasterHeightPx": 840,
          "paperHeightPx": 840,
          "nominalWidthMm": 50,
          "nominalHeightMm": 70
        },
        {
          "key": "luck_label_50x80_600r_300dpi",
          "label": "50 × 80 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 600,
          "renderWidthPx": 570,
          "renderHeightPx": 960,
          "rasterWidthPx": 600,
          "rasterHeightPx": 960,
          "paperHeightPx": 960,
          "nominalWidthMm": 50,
          "nominalHeightMm": 80
        }
      ]
    }
  },
  {
    "modelKey": "luck_u8",
    "profileKey": "luck_u8",
    "family": "luck_normal_a4",
    "variant": "u8",
    "originIds": [
      "com.dingdang.newprint"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "prefixes": [
          "U8_"
        ]
      }
    ],
    "useSpp": true,
    "dpi": 203,
    "widthDots": 1648,
    "canPrintLabel": false,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 300,
        "delayMs": 4
      },
      "imageEncoding": "luck_normal_compressed",
      "postPrintFeedCount": 2,
      "paperPresets": [
        {
          "key": "luck_a4_roll_216mm",
          "label": "216 mm roll",
          "paperMode": "plain",
          "paperWidthPx": 1648,
          "renderWidthPx": 1648,
          "nominalWidthMm": 216
        },
        {
          "key": "luck_a4_roll_56mm",
          "label": "56 mm roll",
          "paperMode": "plain",
          "paperWidthPx": 432,
          "renderWidthPx": 432,
          "nominalWidthMm": 56
        },
        {
          "key": "luck_a4_roll_77mm",
          "label": "77 mm roll",
          "paperMode": "plain",
          "paperWidthPx": 591,
          "renderWidthPx": 591,
          "nominalWidthMm": 77
        },
        {
          "key": "luck_a4_roll_107mm",
          "label": "107 mm roll",
          "paperMode": "plain",
          "paperWidthPx": 832,
          "renderWidthPx": 832,
          "nominalWidthMm": 107
        },
        {
          "key": "luck_a4_roll_148mm",
          "label": "148 mm roll",
          "paperMode": "plain",
          "paperWidthPx": 1184,
          "renderWidthPx": 1184,
          "nominalWidthMm": 148
        },
        {
          "key": "luck_a4_roll_210mm",
          "label": "210 mm roll",
          "paperMode": "plain",
          "paperWidthPx": 1616,
          "renderWidthPx": 1616,
          "nominalWidthMm": 210
        },
        {
          "key": "tag_1648r",
          "label": "Tag",
          "paperMode": "tag",
          "paperWidthPx": 1648,
          "renderWidthPx": 1648
        },
        {
          "key": "blacktag_1648r",
          "label": "Black mark",
          "paperMode": "black_tag",
          "paperWidthPx": 1648,
          "renderWidthPx": 1648
        },
        {
          "key": "luck_a4_folder_a4",
          "label": "A4 sheet",
          "paperMode": "folder",
          "paperWidthPx": 1616,
          "renderWidthPx": 1616,
          "renderHeightPx": 2300,
          "nominalWidthMm": 210,
          "standardFormat": "a4"
        },
        {
          "key": "luck_a4_folder_a5",
          "label": "A5 sheet",
          "paperMode": "folder",
          "paperWidthPx": 1108,
          "renderWidthPx": 1108,
          "renderHeightPx": 1616,
          "nominalWidthMm": 148,
          "standardFormat": "a5"
        },
        {
          "key": "luck_a4_folder_letter",
          "label": "Letter sheet",
          "paperMode": "folder",
          "paperWidthPx": 1648,
          "renderWidthPx": 1648,
          "renderHeightPx": 2160,
          "nominalWidthMm": 216,
          "standardFormat": "letter"
        },
        {
          "key": "luck_a4_folder_legal",
          "label": "Legal sheet",
          "paperMode": "folder",
          "paperWidthPx": 1648,
          "renderWidthPx": 1648,
          "renderHeightPx": 2768,
          "nominalWidthMm": 216,
          "standardFormat": "legal"
        },
        {
          "key": "tattoo_1648r",
          "label": "Tattoo",
          "paperMode": "tattoo",
          "paperWidthPx": 1648,
          "renderWidthPx": 1648
        },
        {
          "key": "luck_label_50x15_400r_203dpi",
          "label": "50 × 15 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 400,
          "renderWidthPx": 380,
          "renderHeightPx": 120,
          "rasterWidthPx": 400,
          "rasterHeightPx": 120,
          "paperHeightPx": 120,
          "nominalWidthMm": 50,
          "nominalHeightMm": 15
        },
        {
          "key": "luck_label_50x30_400r_203dpi",
          "label": "50 × 30 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 400,
          "renderWidthPx": 380,
          "renderHeightPx": 240,
          "rasterWidthPx": 400,
          "rasterHeightPx": 240,
          "paperHeightPx": 240,
          "nominalWidthMm": 50,
          "nominalHeightMm": 30
        },
        {
          "key": "luck_label_50x40_400r_203dpi",
          "label": "50 × 40 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 400,
          "renderWidthPx": 380,
          "renderHeightPx": 320,
          "rasterWidthPx": 400,
          "rasterHeightPx": 320,
          "paperHeightPx": 320,
          "nominalWidthMm": 50,
          "nominalHeightMm": 40
        },
        {
          "key": "luck_label_50x50_400r_203dpi",
          "label": "50 × 50 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 400,
          "renderWidthPx": 380,
          "renderHeightPx": 400,
          "rasterWidthPx": 400,
          "rasterHeightPx": 400,
          "paperHeightPx": 400,
          "nominalWidthMm": 50,
          "nominalHeightMm": 50
        }
      ]
    }
  },
  {
    "modelKey": "luck_d80",
    "profileKey": "luck_d80",
    "family": "luck_normal_a4",
    "variant": "d80",
    "originIds": [
      "com.dingdang.newprint"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "prefixes": [
          "D80-",
          "D80_",
          "DP_D80_",
          "DP-D80_",
          "E80_",
          "CASA-01_"
        ]
      },
      {
        "prefixes": [
          "D80_"
        ],
        "marketingNames": [
          "PeriPage_A40",
          "DYD80"
        ]
      }
    ],
    "useSpp": true,
    "dpi": 203,
    "widthDots": 1648,
    "canPrintLabel": false,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 300,
        "delayMs": 4
      },
      "imageEncoding": "luck_normal_compressed",
      "postPrintFeedCount": 2,
      "paperPresets": [
        {
          "key": "luck_a4_roll_216mm",
          "label": "216 mm roll",
          "paperMode": "plain",
          "paperWidthPx": 1648,
          "renderWidthPx": 1648,
          "nominalWidthMm": 216
        },
        {
          "key": "luck_a4_roll_56mm",
          "label": "56 mm roll",
          "paperMode": "plain",
          "paperWidthPx": 432,
          "renderWidthPx": 432,
          "nominalWidthMm": 56
        },
        {
          "key": "luck_a4_roll_77mm",
          "label": "77 mm roll",
          "paperMode": "plain",
          "paperWidthPx": 591,
          "renderWidthPx": 591,
          "nominalWidthMm": 77
        },
        {
          "key": "luck_a4_roll_107mm",
          "label": "107 mm roll",
          "paperMode": "plain",
          "paperWidthPx": 832,
          "renderWidthPx": 832,
          "nominalWidthMm": 107
        },
        {
          "key": "luck_a4_roll_148mm",
          "label": "148 mm roll",
          "paperMode": "plain",
          "paperWidthPx": 1184,
          "renderWidthPx": 1184,
          "nominalWidthMm": 148
        },
        {
          "key": "luck_a4_roll_210mm",
          "label": "210 mm roll",
          "paperMode": "plain",
          "paperWidthPx": 1616,
          "renderWidthPx": 1616,
          "nominalWidthMm": 210
        },
        {
          "key": "tag_1648r",
          "label": "Tag",
          "paperMode": "tag",
          "paperWidthPx": 1648,
          "renderWidthPx": 1648
        },
        {
          "key": "blacktag_1648r",
          "label": "Black mark",
          "paperMode": "black_tag",
          "paperWidthPx": 1648,
          "renderWidthPx": 1648
        },
        {
          "key": "luck_a4_folder_a4",
          "label": "A4 sheet",
          "paperMode": "folder",
          "paperWidthPx": 1616,
          "renderWidthPx": 1616,
          "renderHeightPx": 2300,
          "nominalWidthMm": 210,
          "standardFormat": "a4"
        },
        {
          "key": "luck_a4_folder_a5",
          "label": "A5 sheet",
          "paperMode": "folder",
          "paperWidthPx": 1108,
          "renderWidthPx": 1108,
          "renderHeightPx": 1616,
          "nominalWidthMm": 148,
          "standardFormat": "a5"
        },
        {
          "key": "luck_a4_folder_letter",
          "label": "Letter sheet",
          "paperMode": "folder",
          "paperWidthPx": 1648,
          "renderWidthPx": 1648,
          "renderHeightPx": 2160,
          "nominalWidthMm": 216,
          "standardFormat": "letter"
        },
        {
          "key": "luck_a4_folder_legal",
          "label": "Legal sheet",
          "paperMode": "folder",
          "paperWidthPx": 1648,
          "renderWidthPx": 1648,
          "renderHeightPx": 2768,
          "nominalWidthMm": 216,
          "standardFormat": "legal"
        },
        {
          "key": "tattoo_1648r",
          "label": "Tattoo",
          "paperMode": "tattoo",
          "paperWidthPx": 1648,
          "renderWidthPx": 1648
        },
        {
          "key": "luck_label_50x15_400r_203dpi",
          "label": "50 × 15 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 400,
          "renderWidthPx": 380,
          "renderHeightPx": 120,
          "rasterWidthPx": 400,
          "rasterHeightPx": 120,
          "paperHeightPx": 120,
          "nominalWidthMm": 50,
          "nominalHeightMm": 15
        },
        {
          "key": "luck_label_50x30_400r_203dpi",
          "label": "50 × 30 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 400,
          "renderWidthPx": 380,
          "renderHeightPx": 240,
          "rasterWidthPx": 400,
          "rasterHeightPx": 240,
          "paperHeightPx": 240,
          "nominalWidthMm": 50,
          "nominalHeightMm": 30
        },
        {
          "key": "luck_label_50x40_400r_203dpi",
          "label": "50 × 40 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 400,
          "renderWidthPx": 380,
          "renderHeightPx": 320,
          "rasterWidthPx": 400,
          "rasterHeightPx": 320,
          "paperHeightPx": 320,
          "nominalWidthMm": 50,
          "nominalHeightMm": 40
        },
        {
          "key": "luck_label_50x50_400r_203dpi",
          "label": "50 × 50 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 400,
          "renderWidthPx": 380,
          "renderHeightPx": 400,
          "rasterWidthPx": 400,
          "rasterHeightPx": 400,
          "paperHeightPx": 400,
          "nominalWidthMm": 50,
          "nominalHeightMm": 50
        }
      ]
    }
  },
  {
    "modelKey": "luck_d80h",
    "profileKey": "luck_d80h",
    "family": "luck_normal_a4",
    "variant": "d80h",
    "originIds": [
      "com.dingdang.newprint"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "prefixes": [
          "DP_D80H_"
        ],
        "marketingNames": [
          "DYD80H"
        ]
      }
    ],
    "useSpp": true,
    "dpi": 300,
    "widthDots": 2496,
    "canPrintLabel": false,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 300,
        "delayMs": 4
      },
      "imageEncoding": "luck_normal_compressed",
      "postPrintFeedCount": 2,
      "paperPresets": [
        {
          "key": "luck_a4_roll_216mm_300dpi",
          "label": "216 mm roll",
          "paperMode": "plain",
          "paperWidthPx": 2496,
          "renderWidthPx": 2496,
          "nominalWidthMm": 216
        },
        {
          "key": "luck_a4_roll_56mm_300dpi",
          "label": "56 mm roll",
          "paperMode": "plain",
          "paperWidthPx": 648,
          "renderWidthPx": 648,
          "nominalWidthMm": 56
        },
        {
          "key": "luck_a4_roll_77mm_300dpi",
          "label": "77 mm roll",
          "paperMode": "plain",
          "paperWidthPx": 887,
          "renderWidthPx": 887,
          "nominalWidthMm": 77
        },
        {
          "key": "luck_a4_roll_107mm_300dpi",
          "label": "107 mm roll",
          "paperMode": "plain",
          "paperWidthPx": 1248,
          "renderWidthPx": 1248,
          "nominalWidthMm": 107
        },
        {
          "key": "luck_a4_roll_148mm_300dpi",
          "label": "148 mm roll",
          "paperMode": "plain",
          "paperWidthPx": 1776,
          "renderWidthPx": 1776,
          "nominalWidthMm": 148
        },
        {
          "key": "luck_a4_roll_210mm_300dpi",
          "label": "210 mm roll",
          "paperMode": "plain",
          "paperWidthPx": 2400,
          "renderWidthPx": 2400,
          "nominalWidthMm": 210
        },
        {
          "key": "tag_2496r",
          "label": "Tag",
          "paperMode": "tag",
          "paperWidthPx": 2496,
          "renderWidthPx": 2496
        },
        {
          "key": "blacktag_2496r",
          "label": "Black tag",
          "paperMode": "black_tag",
          "paperWidthPx": 2496,
          "renderWidthPx": 2496
        },
        {
          "key": "luck_a4_folder_a4_300dpi",
          "label": "A4 sheet",
          "paperMode": "folder",
          "paperWidthPx": 2400,
          "renderWidthPx": 2400,
          "renderHeightPx": 3480,
          "nominalWidthMm": 210,
          "standardFormat": "a4"
        },
        {
          "key": "luck_a4_folder_a5_300dpi",
          "label": "A5 sheet",
          "paperMode": "folder",
          "paperWidthPx": 1692,
          "renderWidthPx": 1692,
          "renderHeightPx": 2400,
          "nominalWidthMm": 148,
          "standardFormat": "a5"
        },
        {
          "key": "luck_a4_folder_letter_300dpi",
          "label": "Letter sheet",
          "paperMode": "folder",
          "paperWidthPx": 2496,
          "renderWidthPx": 2496,
          "renderHeightPx": 3240,
          "nominalWidthMm": 216,
          "standardFormat": "letter"
        },
        {
          "key": "luck_a4_folder_legal_300dpi",
          "label": "Legal sheet",
          "paperMode": "folder",
          "paperWidthPx": 2496,
          "renderWidthPx": 2496,
          "renderHeightPx": 4152,
          "nominalWidthMm": 216,
          "standardFormat": "legal"
        },
        {
          "key": "tattoo_2496r",
          "label": "Tattoo",
          "paperMode": "tattoo",
          "paperWidthPx": 2496,
          "renderWidthPx": 2496
        },
        {
          "key": "luck_label_50x15_600r_300dpi",
          "label": "50 × 15 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 600,
          "renderWidthPx": 570,
          "renderHeightPx": 180,
          "rasterWidthPx": 600,
          "rasterHeightPx": 180,
          "paperHeightPx": 180,
          "nominalWidthMm": 50,
          "nominalHeightMm": 15
        },
        {
          "key": "luck_label_50x30_600r_300dpi",
          "label": "50 × 30 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 600,
          "renderWidthPx": 570,
          "renderHeightPx": 360,
          "rasterWidthPx": 600,
          "rasterHeightPx": 360,
          "paperHeightPx": 360,
          "nominalWidthMm": 50,
          "nominalHeightMm": 30
        },
        {
          "key": "luck_label_50x40_600r_300dpi",
          "label": "50 × 40 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 600,
          "renderWidthPx": 570,
          "renderHeightPx": 480,
          "rasterWidthPx": 600,
          "rasterHeightPx": 480,
          "paperHeightPx": 480,
          "nominalWidthMm": 50,
          "nominalHeightMm": 40
        },
        {
          "key": "luck_label_50x50_600r_300dpi",
          "label": "50 × 50 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 600,
          "renderWidthPx": 570,
          "renderHeightPx": 600,
          "rasterWidthPx": 600,
          "rasterHeightPx": 600,
          "paperHeightPx": 600,
          "nominalWidthMm": 50,
          "nominalHeightMm": 50
        }
      ]
    }
  },
  {
    "modelKey": "luck_a80h_way1",
    "profileKey": "luck_a80h_way1",
    "family": "luck_normal_a4",
    "variant": "a80h_way1",
    "originIds": [
      "com.dingdang.newprint"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "prefixes": [
          "DP_A80H_"
        ],
        "marketingNames": [
          "A80H-HD"
        ]
      }
    ],
    "useSpp": true,
    "dpi": 300,
    "widthDots": 2496,
    "canPrintLabel": false,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 300,
        "delayMs": 4
      },
      "imageEncoding": "luck_normal_compressed",
      "postPrintFeedCount": 2,
      "paperPresets": [
        {
          "key": "luck_a4_roll_216mm_300dpi",
          "label": "216 mm roll",
          "paperMode": "plain",
          "paperWidthPx": 2496,
          "renderWidthPx": 2496,
          "nominalWidthMm": 216
        },
        {
          "key": "luck_a4_roll_56mm_300dpi",
          "label": "56 mm roll",
          "paperMode": "plain",
          "paperWidthPx": 648,
          "renderWidthPx": 648,
          "nominalWidthMm": 56
        },
        {
          "key": "luck_a4_roll_77mm_300dpi",
          "label": "77 mm roll",
          "paperMode": "plain",
          "paperWidthPx": 887,
          "renderWidthPx": 887,
          "nominalWidthMm": 77
        },
        {
          "key": "luck_a4_roll_107mm_300dpi",
          "label": "107 mm roll",
          "paperMode": "plain",
          "paperWidthPx": 1248,
          "renderWidthPx": 1248,
          "nominalWidthMm": 107
        },
        {
          "key": "luck_a4_roll_148mm_300dpi",
          "label": "148 mm roll",
          "paperMode": "plain",
          "paperWidthPx": 1776,
          "renderWidthPx": 1776,
          "nominalWidthMm": 148
        },
        {
          "key": "luck_a4_roll_210mm_300dpi",
          "label": "210 mm roll",
          "paperMode": "plain",
          "paperWidthPx": 2400,
          "renderWidthPx": 2400,
          "nominalWidthMm": 210
        },
        {
          "key": "tag_2496r",
          "label": "Tag",
          "paperMode": "tag",
          "paperWidthPx": 2496,
          "renderWidthPx": 2496
        },
        {
          "key": "blacktag_2496r",
          "label": "Black tag",
          "paperMode": "black_tag",
          "paperWidthPx": 2496,
          "renderWidthPx": 2496
        },
        {
          "key": "luck_a4_folder_a4_300dpi",
          "label": "A4 sheet",
          "paperMode": "folder",
          "paperWidthPx": 2400,
          "renderWidthPx": 2400,
          "renderHeightPx": 3480,
          "nominalWidthMm": 210,
          "standardFormat": "a4"
        },
        {
          "key": "luck_a4_folder_a5_300dpi",
          "label": "A5 sheet",
          "paperMode": "folder",
          "paperWidthPx": 1692,
          "renderWidthPx": 1692,
          "renderHeightPx": 2400,
          "nominalWidthMm": 148,
          "standardFormat": "a5"
        },
        {
          "key": "luck_a4_folder_letter_300dpi",
          "label": "Letter sheet",
          "paperMode": "folder",
          "paperWidthPx": 2496,
          "renderWidthPx": 2496,
          "renderHeightPx": 3240,
          "nominalWidthMm": 216,
          "standardFormat": "letter"
        },
        {
          "key": "luck_a4_folder_legal_300dpi",
          "label": "Legal sheet",
          "paperMode": "folder",
          "paperWidthPx": 2496,
          "renderWidthPx": 2496,
          "renderHeightPx": 4152,
          "nominalWidthMm": 216,
          "standardFormat": "legal"
        },
        {
          "key": "tattoo_2496r",
          "label": "Tattoo",
          "paperMode": "tattoo",
          "paperWidthPx": 2496,
          "renderWidthPx": 2496
        },
        {
          "key": "luck_label_50x15_600r_300dpi",
          "label": "50 × 15 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 600,
          "renderWidthPx": 570,
          "renderHeightPx": 180,
          "rasterWidthPx": 600,
          "rasterHeightPx": 180,
          "paperHeightPx": 180,
          "nominalWidthMm": 50,
          "nominalHeightMm": 15
        },
        {
          "key": "luck_label_50x30_600r_300dpi",
          "label": "50 × 30 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 600,
          "renderWidthPx": 570,
          "renderHeightPx": 360,
          "rasterWidthPx": 600,
          "rasterHeightPx": 360,
          "paperHeightPx": 360,
          "nominalWidthMm": 50,
          "nominalHeightMm": 30
        },
        {
          "key": "luck_label_50x40_600r_300dpi",
          "label": "50 × 40 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 600,
          "renderWidthPx": 570,
          "renderHeightPx": 480,
          "rasterWidthPx": 600,
          "rasterHeightPx": 480,
          "paperHeightPx": 480,
          "nominalWidthMm": 50,
          "nominalHeightMm": 40
        },
        {
          "key": "luck_label_50x50_600r_300dpi",
          "label": "50 × 50 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 600,
          "renderWidthPx": 570,
          "renderHeightPx": 600,
          "rasterWidthPx": 600,
          "rasterHeightPx": 600,
          "paperHeightPx": 600,
          "nominalWidthMm": 50,
          "nominalHeightMm": 50
        }
      ]
    }
  },
  {
    "modelKey": "luck_qirui_q1",
    "profileKey": "luck_qirui_q1",
    "family": "luck_normal",
    "variant": "qirui_q1",
    "originIds": [
      "com.dingdang.newprint"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "prefixes": [
          "QIRUI_Q1_"
        ]
      }
    ],
    "useSpp": true,
    "dpi": 203,
    "widthDots": 384,
    "canPrintLabel": false,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 180,
        "delayMs": 4
      },
      "imageEncoding": "luck_normal_raw",
      "postPrintFeedCount": 2,
      "paperPresets": [
        {
          "key": "plain_384r",
          "label": "Plain roll",
          "paperMode": "plain",
          "paperWidthPx": 384,
          "renderWidthPx": 384,
          "nominalWidthMm": 50
        },
        {
          "key": "tag_384r",
          "label": "Tag",
          "paperMode": "tag",
          "paperWidthPx": 384,
          "renderWidthPx": 384
        },
        {
          "key": "blacktag_384r",
          "label": "Black tag",
          "paperMode": "black_tag",
          "paperWidthPx": 384,
          "renderWidthPx": 384
        },
        {
          "key": "tattoo_384r",
          "label": "Tattoo",
          "paperMode": "tattoo",
          "paperWidthPx": 384,
          "renderWidthPx": 384
        },
        {
          "key": "luck_label_50x15_384r_203dpi",
          "label": "50 × 15 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 384,
          "renderWidthPx": 380,
          "renderHeightPx": 120,
          "rasterWidthPx": 384,
          "rasterHeightPx": 120,
          "paperHeightPx": 120,
          "nominalWidthMm": 50,
          "nominalHeightMm": 15
        },
        {
          "key": "luck_label_50x20_384r_203dpi",
          "label": "50 × 20 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 384,
          "renderWidthPx": 380,
          "renderHeightPx": 160,
          "rasterWidthPx": 384,
          "rasterHeightPx": 160,
          "paperHeightPx": 160,
          "nominalWidthMm": 50,
          "nominalHeightMm": 20
        },
        {
          "key": "luck_label_50x30_384r_203dpi",
          "label": "50 × 30 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 384,
          "renderWidthPx": 380,
          "renderHeightPx": 240,
          "rasterWidthPx": 384,
          "rasterHeightPx": 240,
          "paperHeightPx": 240,
          "nominalWidthMm": 50,
          "nominalHeightMm": 30
        },
        {
          "key": "luck_label_50x40_384r_203dpi",
          "label": "50 × 40 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 384,
          "renderWidthPx": 380,
          "renderHeightPx": 320,
          "rasterWidthPx": 384,
          "rasterHeightPx": 320,
          "paperHeightPx": 320,
          "nominalWidthMm": 50,
          "nominalHeightMm": 40
        },
        {
          "key": "luck_label_50x50_384r_203dpi",
          "label": "50 × 50 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 384,
          "renderWidthPx": 380,
          "renderHeightPx": 400,
          "rasterWidthPx": 384,
          "rasterHeightPx": 400,
          "paperHeightPx": 400,
          "nominalWidthMm": 50,
          "nominalHeightMm": 50
        },
        {
          "key": "luck_label_50x60_384r_203dpi",
          "label": "50 × 60 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 384,
          "renderWidthPx": 380,
          "renderHeightPx": 480,
          "rasterWidthPx": 384,
          "rasterHeightPx": 480,
          "paperHeightPx": 480,
          "nominalWidthMm": 50,
          "nominalHeightMm": 60
        },
        {
          "key": "luck_label_50x70_384r_203dpi",
          "label": "50 × 70 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 384,
          "renderWidthPx": 380,
          "renderHeightPx": 560,
          "rasterWidthPx": 384,
          "rasterHeightPx": 560,
          "paperHeightPx": 560,
          "nominalWidthMm": 50,
          "nominalHeightMm": 70
        },
        {
          "key": "luck_label_50x80_384r_203dpi",
          "label": "50 × 80 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 384,
          "renderWidthPx": 380,
          "renderHeightPx": 640,
          "rasterWidthPx": 384,
          "rasterHeightPx": 640,
          "paperHeightPx": 640,
          "nominalWidthMm": 50,
          "nominalHeightMm": 80
        },
        {
          "key": "luck_label_50x90_384r_203dpi",
          "label": "50 × 90 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 384,
          "renderWidthPx": 380,
          "renderHeightPx": 720,
          "rasterWidthPx": 384,
          "rasterHeightPx": 720,
          "paperHeightPx": 720,
          "nominalWidthMm": 50,
          "nominalHeightMm": 90
        },
        {
          "key": "luck_label_50x100_384r_203dpi",
          "label": "50 × 100 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 384,
          "renderWidthPx": 380,
          "renderHeightPx": 800,
          "rasterWidthPx": 384,
          "rasterHeightPx": 800,
          "paperHeightPx": 800,
          "nominalWidthMm": 50,
          "nominalHeightMm": 100
        },
        {
          "key": "luck_label_50x110_384r_203dpi",
          "label": "50 × 110 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 384,
          "renderWidthPx": 380,
          "renderHeightPx": 880,
          "rasterWidthPx": 384,
          "rasterHeightPx": 880,
          "paperHeightPx": 880,
          "nominalWidthMm": 50,
          "nominalHeightMm": 110
        },
        {
          "key": "luck_label_50x120_384r_203dpi",
          "label": "50 × 120 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 384,
          "renderWidthPx": 380,
          "renderHeightPx": 960,
          "rasterWidthPx": 384,
          "rasterHeightPx": 960,
          "paperHeightPx": 960,
          "nominalWidthMm": 50,
          "nominalHeightMm": 120
        }
      ]
    }
  },
  {
    "modelKey": "luck_qirui_q2",
    "profileKey": "luck_qirui_q2",
    "family": "luck_normal",
    "variant": "qirui_q2",
    "originIds": [
      "com.dingdang.newprint"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "prefixes": [
          "QIRUI_Q2_"
        ]
      }
    ],
    "useSpp": true,
    "dpi": 300,
    "widthDots": 576,
    "canPrintLabel": false,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 180,
        "delayMs": 4
      },
      "imageEncoding": "luck_normal_raw",
      "postPrintFeedCount": 2,
      "paperPresets": [
        {
          "key": "plain_576r",
          "label": "Plain roll",
          "paperMode": "plain",
          "paperWidthPx": 576,
          "renderWidthPx": 576,
          "nominalWidthMm": 50
        },
        {
          "key": "tag_576r",
          "label": "Tag",
          "paperMode": "tag",
          "paperWidthPx": 576,
          "renderWidthPx": 576
        },
        {
          "key": "blacktag_576r",
          "label": "Black tag",
          "paperMode": "black_tag",
          "paperWidthPx": 576,
          "renderWidthPx": 576
        },
        {
          "key": "tattoo_576r",
          "label": "Tattoo",
          "paperMode": "tattoo",
          "paperWidthPx": 576,
          "renderWidthPx": 576
        },
        {
          "key": "luck_label_50x15_576r_300dpi",
          "label": "50 × 15 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 576,
          "renderWidthPx": 570,
          "renderHeightPx": 180,
          "rasterWidthPx": 576,
          "rasterHeightPx": 180,
          "paperHeightPx": 180,
          "nominalWidthMm": 50,
          "nominalHeightMm": 15
        },
        {
          "key": "luck_label_50x20_576r_300dpi",
          "label": "50 × 20 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 576,
          "renderWidthPx": 570,
          "renderHeightPx": 240,
          "rasterWidthPx": 576,
          "rasterHeightPx": 240,
          "paperHeightPx": 240,
          "nominalWidthMm": 50,
          "nominalHeightMm": 20
        },
        {
          "key": "luck_label_50x30_576r_300dpi",
          "label": "50 × 30 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 576,
          "renderWidthPx": 570,
          "renderHeightPx": 360,
          "rasterWidthPx": 576,
          "rasterHeightPx": 360,
          "paperHeightPx": 360,
          "nominalWidthMm": 50,
          "nominalHeightMm": 30
        },
        {
          "key": "luck_label_50x40_576r_300dpi",
          "label": "50 × 40 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 576,
          "renderWidthPx": 570,
          "renderHeightPx": 480,
          "rasterWidthPx": 576,
          "rasterHeightPx": 480,
          "paperHeightPx": 480,
          "nominalWidthMm": 50,
          "nominalHeightMm": 40
        },
        {
          "key": "luck_label_50x50_576r_300dpi",
          "label": "50 × 50 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 576,
          "renderWidthPx": 570,
          "renderHeightPx": 600,
          "rasterWidthPx": 576,
          "rasterHeightPx": 600,
          "paperHeightPx": 600,
          "nominalWidthMm": 50,
          "nominalHeightMm": 50
        },
        {
          "key": "luck_label_50x60_576r_300dpi",
          "label": "50 × 60 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 576,
          "renderWidthPx": 570,
          "renderHeightPx": 720,
          "rasterWidthPx": 576,
          "rasterHeightPx": 720,
          "paperHeightPx": 720,
          "nominalWidthMm": 50,
          "nominalHeightMm": 60
        },
        {
          "key": "luck_label_50x70_576r_300dpi",
          "label": "50 × 70 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 576,
          "renderWidthPx": 570,
          "renderHeightPx": 840,
          "rasterWidthPx": 576,
          "rasterHeightPx": 840,
          "paperHeightPx": 840,
          "nominalWidthMm": 50,
          "nominalHeightMm": 70
        },
        {
          "key": "luck_label_50x80_576r_300dpi",
          "label": "50 × 80 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 576,
          "renderWidthPx": 570,
          "renderHeightPx": 960,
          "rasterWidthPx": 576,
          "rasterHeightPx": 960,
          "paperHeightPx": 960,
          "nominalWidthMm": 50,
          "nominalHeightMm": 80
        },
        {
          "key": "luck_label_50x90_576r_300dpi",
          "label": "50 × 90 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 576,
          "renderWidthPx": 570,
          "renderHeightPx": 1080,
          "rasterWidthPx": 576,
          "rasterHeightPx": 1080,
          "paperHeightPx": 1080,
          "nominalWidthMm": 50,
          "nominalHeightMm": 90
        },
        {
          "key": "luck_label_50x100_576r_300dpi",
          "label": "50 × 100 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 576,
          "renderWidthPx": 570,
          "renderHeightPx": 1200,
          "rasterWidthPx": 576,
          "rasterHeightPx": 1200,
          "paperHeightPx": 1200,
          "nominalWidthMm": 50,
          "nominalHeightMm": 100
        },
        {
          "key": "luck_label_50x110_576r_300dpi",
          "label": "50 × 110 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 576,
          "renderWidthPx": 570,
          "renderHeightPx": 1320,
          "rasterWidthPx": 576,
          "rasterHeightPx": 1320,
          "paperHeightPx": 1320,
          "nominalWidthMm": 50,
          "nominalHeightMm": 110
        },
        {
          "key": "luck_label_50x120_576r_300dpi",
          "label": "50 × 120 mm labels",
          "paperMode": "tag",
          "paperWidthPx": 576,
          "renderWidthPx": 570,
          "renderHeightPx": 1440,
          "rasterWidthPx": 576,
          "rasterHeightPx": 1440,
          "paperHeightPx": 1440,
          "nominalWidthMm": 50,
          "nominalHeightMm": 120
        }
      ]
    }
  },
  {
    "modelKey": "luckp_a41",
    "profileKey": "luck_a41_luckp",
    "family": "luck_normal_a4",
    "variant": "luckp_a41",
    "originIds": [
      "com.dingdang.newprint"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "prefixes": [
          "LuckP_A41_"
        ]
      }
    ],
    "useSpp": true,
    "dpi": 203,
    "widthDots": 1616,
    "canPrintLabel": false,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 300,
        "delayMs": 4
      },
      "imageEncoding": "luck_normal_raw",
      "postPrintFeedCount": 2,
      "paperPresets": [
        {
          "key": "luck_a4_roll_210mm",
          "label": "210 mm roll",
          "paperMode": "plain",
          "paperWidthPx": 1616,
          "renderWidthPx": 1616,
          "nominalWidthMm": 210
        },
        {
          "key": "luck_a4_roll_56mm",
          "label": "56 mm roll",
          "paperMode": "plain",
          "paperWidthPx": 432,
          "renderWidthPx": 432,
          "nominalWidthMm": 56
        },
        {
          "key": "luck_a4_roll_77mm",
          "label": "77 mm roll",
          "paperMode": "plain",
          "paperWidthPx": 591,
          "renderWidthPx": 591,
          "nominalWidthMm": 77
        },
        {
          "key": "luck_a4_roll_107mm",
          "label": "107 mm roll",
          "paperMode": "plain",
          "paperWidthPx": 832,
          "renderWidthPx": 832,
          "nominalWidthMm": 107
        },
        {
          "key": "luck_a4_roll_148mm",
          "label": "148 mm roll",
          "paperMode": "plain",
          "paperWidthPx": 1184,
          "renderWidthPx": 1184,
          "nominalWidthMm": 148
        },
        {
          "key": "tag_1616r",
          "label": "Tag",
          "paperMode": "tag",
          "paperWidthPx": 1616,
          "renderWidthPx": 1616
        },
        {
          "key": "blacktag_1616r",
          "label": "Black mark",
          "paperMode": "black_tag",
          "paperWidthPx": 1616,
          "renderWidthPx": 1616
        },
        {
          "key": "luck_a4_folder_a4",
          "label": "A4 sheet",
          "paperMode": "folder",
          "paperWidthPx": 1616,
          "renderWidthPx": 1616,
          "renderHeightPx": 2300,
          "nominalWidthMm": 210,
          "standardFormat": "a4"
        },
        {
          "key": "tattoo_1616r",
          "label": "Tattoo",
          "paperMode": "tattoo",
          "paperWidthPx": 1616,
          "renderWidthPx": 1616
        }
      ]
    }
  },
  {
    "modelKey": "luckp_a42",
    "profileKey": "luck_a42_luckp",
    "family": "luck_normal_a4",
    "variant": "luckp_a42",
    "originIds": [
      "com.dingdang.newprint"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "prefixes": [
          "LuckP_A42_"
        ]
      }
    ],
    "useSpp": true,
    "dpi": 203,
    "widthDots": 1616,
    "canPrintLabel": false,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 300,
        "delayMs": 4
      },
      "imageEncoding": "luck_normal_compressed",
      "postPrintFeedCount": 2,
      "paperPresets": [
        {
          "key": "luck_a4_roll_210mm",
          "label": "210 mm roll",
          "paperMode": "plain",
          "paperWidthPx": 1616,
          "renderWidthPx": 1616,
          "nominalWidthMm": 210
        },
        {
          "key": "luck_a4_roll_56mm",
          "label": "56 mm roll",
          "paperMode": "plain",
          "paperWidthPx": 432,
          "renderWidthPx": 432,
          "nominalWidthMm": 56
        },
        {
          "key": "luck_a4_roll_77mm",
          "label": "77 mm roll",
          "paperMode": "plain",
          "paperWidthPx": 591,
          "renderWidthPx": 591,
          "nominalWidthMm": 77
        },
        {
          "key": "luck_a4_roll_107mm",
          "label": "107 mm roll",
          "paperMode": "plain",
          "paperWidthPx": 832,
          "renderWidthPx": 832,
          "nominalWidthMm": 107
        },
        {
          "key": "luck_a4_roll_148mm",
          "label": "148 mm roll",
          "paperMode": "plain",
          "paperWidthPx": 1184,
          "renderWidthPx": 1184,
          "nominalWidthMm": 148
        },
        {
          "key": "tag_1616r",
          "label": "Tag",
          "paperMode": "tag",
          "paperWidthPx": 1616,
          "renderWidthPx": 1616
        },
        {
          "key": "blacktag_1616r",
          "label": "Black mark",
          "paperMode": "black_tag",
          "paperWidthPx": 1616,
          "renderWidthPx": 1616
        },
        {
          "key": "luck_a4_folder_a4",
          "label": "A4 sheet",
          "paperMode": "folder",
          "paperWidthPx": 1616,
          "renderWidthPx": 1616,
          "renderHeightPx": 2300,
          "nominalWidthMm": 210,
          "standardFormat": "a4"
        },
        {
          "key": "tattoo_1616r",
          "label": "Tattoo",
          "paperMode": "tattoo",
          "paperWidthPx": 1616,
          "renderWidthPx": 1616
        }
      ]
    }
  },
  {
    "modelKey": "eleph_tspl_p1",
    "profileKey": "eleph_tspl_p1",
    "family": "eleph_tspl",
    "variant": "p1",
    "originIds": [
      "com.sandu.JxPrinter"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "prefixes": [
          "P1_"
        ]
      }
    ],
    "useSpp": true,
    "dpi": 203,
    "widthDots": 384,
    "canPrintLabel": true,
    "continuous": false
  },
  {
    "modelKey": "toprint_tspl_p1",
    "profileKey": "toprint_tspl_p1",
    "family": "toprint_tspl",
    "variant": "p1",
    "originIds": [
      "com.fyhd.toprint"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "substrings": [
          "P1"
        ],
        "namePattern": {
          "source": "^(?:(?!.*(?:LE|P11|P2|P3|P5|YHK)).*(?:P1).*)$",
          "flags": "s",
          "caseSensitive": true
        }
      }
    ],
    "useSpp": true,
    "dpi": 203,
    "widthDots": 384,
    "canPrintLabel": true,
    "continuous": true
  },
  {
    "modelKey": "toprint_hprt_esc_zl1",
    "profileKey": "toprint_hprt_esc_zl1",
    "family": "toprint_hprt_esc",
    "variant": "zl1",
    "originIds": [
      "com.fyhd.toprint"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "substrings": [
          "P2",
          "P5"
        ],
        "namePattern": {
          "source": "^(?:(?!.*(?:LE)).*(?:P2|P5).*)$",
          "flags": "s",
          "caseSensitive": true
        }
      }
    ],
    "useSpp": true,
    "dpi": 203,
    "widthDots": 384,
    "canPrintLabel": true,
    "continuous": true
  },
  {
    "modelKey": "niimbot_d11",
    "profileKey": "niimbot_d11",
    "family": "niimbot",
    "variant": "d11_auto",
    "originIds": [
      "com.gengcon.android.jccloudprinter"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "exactNames": [
          "D11"
        ],
        "prefixes": [
          "D11-",
          "D11_"
        ]
      }
    ],
    "useSpp": false,
    "dpi": 203,
    "widthDots": 96,
    "canPrintLabel": true,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 180,
        "delayMs": 10
      },
      "imageEncoding": "niimbot_d110",
      "postPrintFeedCount": 0,
      "paperPresets": [
        {
          "key": "default_96r",
          "label": "Default",
          "paperWidthPx": 96,
          "renderWidthPx": 96
        }
      ]
    }
  },
  {
    "modelKey": "niimbot_d11s",
    "profileKey": "niimbot_d11",
    "family": "niimbot",
    "variant": "d11_v1",
    "originIds": [
      "com.gengcon.android.jccloudprinter"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "exactNames": [
          "D11S"
        ],
        "prefixes": [
          "D11S-",
          "D11S_"
        ]
      }
    ],
    "useSpp": false,
    "dpi": 203,
    "widthDots": 96,
    "canPrintLabel": true,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 180,
        "delayMs": 10
      },
      "imageEncoding": "niimbot_d110",
      "postPrintFeedCount": 0,
      "paperPresets": [
        {
          "key": "default_96r",
          "label": "Default",
          "paperWidthPx": 96,
          "renderWidthPx": 96
        }
      ]
    }
  },
  {
    "modelKey": "niimbot_d110",
    "profileKey": "niimbot_d110",
    "family": "niimbot",
    "variant": "d110",
    "originIds": [
      "com.gengcon.android.jccloudprinter"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "exactNames": [
          "D110"
        ],
        "prefixes": [
          "D110-",
          "D110_"
        ]
      }
    ],
    "useSpp": false,
    "dpi": 203,
    "widthDots": 96,
    "canPrintLabel": true,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 180,
        "delayMs": 10
      },
      "imageEncoding": "niimbot_d110",
      "postPrintFeedCount": 0,
      "paperPresets": [
        {
          "key": "default_96r",
          "label": "Default",
          "paperWidthPx": 96,
          "renderWidthPx": 96
        }
      ]
    }
  },
  {
    "modelKey": "phomemo_m02s",
    "profileKey": "phomemo_m02s",
    "family": "phomemo_esc",
    "variant": "m02s",
    "originIds": [
      "com.quyin.phomemo"
    ],
    "whitespaceMode": "trim",
    "detections": [
      {
        "exactNames": [
          "M02S",
          "Mr.in_M02S"
        ]
      }
    ],
    "useSpp": true,
    "dpi": 300,
    "widthDots": 576,
    "canPrintLabel": true,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 128,
        "delayMs": 20
      },
      "imageEncoding": "phomemo_esc_raster",
      "postPrintFeedCount": 2,
      "paperPresets": [
        {
          "key": "plain_576r",
          "label": "Plain roll",
          "paperMode": "plain",
          "paperWidthPx": 576,
          "renderWidthPx": 576,
          "nominalWidthMm": 53
        },
        {
          "key": "tag_576r",
          "label": "Tag",
          "paperMode": "tag",
          "paperWidthPx": 576,
          "renderWidthPx": 576
        }
      ]
    }
  },
  {
    "modelKey": "phomemo_m02",
    "profileKey": "phomemo_m02",
    "family": "phomemo_esc",
    "variant": "m02",
    "originIds": [
      "com.quyin.phomemo"
    ],
    "whitespaceMode": "trim",
    "detections": [
      {
        "exactNames": [
          "M02",
          "M02C",
          "Mr.in",
          "Mr.in_M02"
        ]
      }
    ],
    "useSpp": true,
    "dpi": 203,
    "widthDots": 384,
    "canPrintLabel": true,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 128,
        "delayMs": 20
      },
      "imageEncoding": "phomemo_esc_raster",
      "postPrintFeedCount": 2,
      "paperPresets": [
        {
          "key": "plain_384r",
          "label": "Plain roll",
          "paperMode": "plain",
          "paperWidthPx": 384,
          "renderWidthPx": 384,
          "nominalWidthMm": 53
        },
        {
          "key": "tag_384r",
          "label": "Tag",
          "paperMode": "tag",
          "paperWidthPx": 384,
          "renderWidthPx": 384
        }
      ]
    }
  },
  {
    "modelKey": "phomemo_m02x",
    "profileKey": "phomemo_m02x",
    "family": "phomemo_esc",
    "variant": "m02x",
    "originIds": [
      "com.quyin.phomemo"
    ],
    "whitespaceMode": "trim",
    "detections": [
      {
        "exactNames": [
          "M02X",
          "M02D",
          "M02E",
          "MR2",
          "M02A",
          "KP-Q1"
        ]
      }
    ],
    "useSpp": true,
    "dpi": 203,
    "widthDots": 384,
    "canPrintLabel": false,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 128,
        "delayMs": 20
      },
      "imageEncoding": "phomemo_esc_raster",
      "postPrintFeedCount": 2,
      "paperPresets": [
        {
          "key": "plain_384r",
          "label": "Plain roll",
          "paperMode": "plain",
          "paperWidthPx": 384,
          "renderWidthPx": 384,
          "nominalWidthMm": 53
        }
      ]
    }
  },
  {
    "modelKey": "phomemo_t02",
    "profileKey": "phomemo_t02",
    "family": "phomemo_esc",
    "variant": "t02",
    "originIds": [
      "com.quyin.phomemo"
    ],
    "whitespaceMode": "trim",
    "detections": [
      {
        "exactNames": [
          "T02",
          "T02E",
          "C02E"
        ]
      }
    ],
    "useSpp": true,
    "dpi": 203,
    "widthDots": 384,
    "canPrintLabel": true,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 128,
        "delayMs": 20
      },
      "imageEncoding": "phomemo_esc_raster",
      "postPrintFeedCount": 2,
      "paperPresets": [
        {
          "key": "plain_384r",
          "label": "Plain roll",
          "paperMode": "plain",
          "paperWidthPx": 384,
          "renderWidthPx": 384,
          "nominalWidthMm": 53
        },
        {
          "key": "tag_384r",
          "label": "Tag",
          "paperMode": "tag",
          "paperWidthPx": 384,
          "renderWidthPx": 384
        }
      ]
    }
  },
  {
    "modelKey": "phomemo_m02_pro",
    "profileKey": "phomemo_m02_pro",
    "family": "phomemo_esc",
    "variant": "m02_pro",
    "originIds": [
      "com.quyin.phomemo"
    ],
    "whitespaceMode": "trim",
    "detections": [
      {
        "exactNames": [
          "M02 Pro",
          "M02PRO",
          "sandymaro"
        ]
      }
    ],
    "useSpp": true,
    "dpi": 300,
    "widthDots": 576,
    "canPrintLabel": true,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 128,
        "delayMs": 20
      },
      "imageEncoding": "phomemo_esc_raster",
      "postPrintFeedCount": 2,
      "paperPresets": [
        {
          "key": "plain_576r",
          "label": "Plain roll",
          "paperMode": "plain",
          "paperWidthPx": 576,
          "renderWidthPx": 576,
          "nominalWidthMm": 53
        },
        {
          "key": "tag_576r",
          "label": "Tag",
          "paperMode": "tag",
          "paperWidthPx": 576,
          "renderWidthPx": 576
        }
      ]
    }
  },
  {
    "modelKey": "printmaster_m110",
    "profileKey": "printmaster_m_384",
    "family": "phomemo_esc",
    "variant": "printmaster_m110",
    "originIds": [
      "com.project.aimotech.printmaster"
    ],
    "whitespaceMode": "remove",
    "detections": [
      {
        "exactNames": [
          "M108",
          "M108_Z",
          "M108TA",
          "M109",
          "M105",
          "M110",
          "M110S",
          "M110s",
          "M110R",
          "M110r"
        ],
        "prefixes": [
          "Q042",
          "Q045",
          "Q061",
          "Q062",
          "Q194",
          "Q431",
          "Q437",
          "Q120",
          "Q524",
          "Q593",
          "Q043",
          "Q317",
          "M002",
          "Q002",
          "Q011",
          "Q026",
          "Q034",
          "Q119",
          "Q192",
          "Q468"
        ]
      }
    ],
    "useSpp": true,
    "dpi": 203,
    "widthDots": 384,
    "canPrintLabel": false,
    "continuous": false,
    "profile": {
      "stream": {
        "chunkSize": 128,
        "delayMs": 20
      },
      "imageEncoding": "phomemo_esc_raster",
      "postPrintFeedCount": 0,
      "paperPresets": [
        {
          "key": "tag_384r",
          "label": "Tag",
          "paperMode": "tag",
          "paperWidthPx": 384,
          "renderWidthPx": 384
        }
      ]
    }
  },
  {
    "modelKey": "printmaster_m120",
    "profileKey": "printmaster_m_384",
    "family": "phomemo_esc",
    "variant": "printmaster_m120",
    "originIds": [
      "com.project.aimotech.printmaster"
    ],
    "whitespaceMode": "remove",
    "detections": [
      {
        "exactNames": [
          "M102",
          "M120"
        ],
        "prefixes": [
          "Q306",
          "Q481",
          "Q485",
          "Q009",
          "Q244",
          "Q451",
          "Q592"
        ]
      }
    ],
    "useSpp": true,
    "dpi": 203,
    "widthDots": 384,
    "canPrintLabel": false,
    "continuous": false,
    "profile": {
      "stream": {
        "chunkSize": 128,
        "delayMs": 20
      },
      "imageEncoding": "phomemo_esc_raster",
      "postPrintFeedCount": 0,
      "paperPresets": [
        {
          "key": "tag_384r",
          "label": "Tag",
          "paperMode": "tag",
          "paperWidthPx": 384,
          "renderWidthPx": 384
        }
      ]
    }
  },
  {
    "modelKey": "instaprint_ctp500_coreprint",
    "profileKey": "instaprint_ctp500",
    "family": "instaprint_core",
    "variant": "ctp500",
    "originIds": [
      "com.bes.print.insta"
    ],
    "whitespaceMode": "preserve",
    "marketingNames": [
      "CTP-500"
    ],
    "detections": [
      {
        "prefixes": [
          "CorePrint",
          "Teal Printer",
          "Black Printer",
          "Purple Printer",
          "B Pink Printer",
          "Cherry Printer",
          "Floral Printer",
          "Check Printer",
          "Smiley Printer",
          "Stone Printer",
          "P Pink Printer",
          "YHK"
        ]
      }
    ],
    "useSpp": true,
    "dpi": 203,
    "widthDots": 384,
    "canPrintLabel": false,
    "continuous": true
  },
  {
    "modelKey": "funny_lx_d",
    "profileKey": "funny_lx_384",
    "family": "funny_lx",
    "variant": "lx_d_direct",
    "originIds": [
      "com.lailaixiong.funnyprint"
    ],
    "whitespaceMode": "preserve",
    "marketingNames": [
      "BH-01"
    ],
    "detections": [
      {
        "exactNames": [
          "LX-D01",
          "LX-D02",
          "LX-D2",
          "LX-D3",
          "LX-D4",
          "LX-D5",
          "LX-D6",
          "LX-D7",
          "LX-D8",
          "LX-D9",
          "LX-D03",
          "LX-D04",
          "LX-D05",
          "LX-D06",
          "LX-D07",
          "LX-D08",
          "LX-D09"
        ]
      }
    ],
    "useSpp": false,
    "dpi": 203,
    "widthDots": 384,
    "canPrintLabel": false,
    "continuous": true
  },
  {
    "modelKey": "orgstra_s001",
    "profileKey": "yk_astra_p1_s001",
    "family": "yk_astra_p1",
    "variant": "s001",
    "originIds": [
      "com.xinye.snaptag"
    ],
    "whitespaceMode": "preserve",
    "marketingNames": [
      "Orgstra S001"
    ],
    "detections": [
      {
        "exactNames": [
          "S001"
        ]
      }
    ],
    "useSpp": true,
    "dpi": 203,
    "widthDots": 90,
    "canPrintLabel": true,
    "continuous": true
  },
  {
    "modelKey": "luck_apa49",
    "profileKey": "luck_lujiang_a4_dense",
    "family": "luck_normal_a4",
    "variant": "lujiang_a4",
    "originIds": [
      "com.dingdang.newprint"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "prefixes": [
          "E49_"
        ]
      },
      {
        "prefixes": [
          "APA49_"
        ],
        "marketingNames": [
          "A49"
        ]
      }
    ],
    "useSpp": true,
    "dpi": 203,
    "widthDots": 1648,
    "canPrintLabel": false,
    "continuous": true,
    "profile": {
      "stream": {
        "chunkSize": 300,
        "delayMs": 4
      },
      "imageEncoding": "luck_normal_compressed",
      "postPrintFeedCount": 2,
      "paperPresets": [
        {
          "key": "luck_a4_roll_216mm",
          "label": "216 mm roll",
          "paperMode": "plain",
          "paperWidthPx": 1648,
          "renderWidthPx": 1648,
          "nominalWidthMm": 216
        },
        {
          "key": "luck_a4_roll_56mm",
          "label": "56 mm roll",
          "paperMode": "plain",
          "paperWidthPx": 432,
          "renderWidthPx": 432,
          "nominalWidthMm": 56
        },
        {
          "key": "luck_a4_roll_77mm",
          "label": "77 mm roll",
          "paperMode": "plain",
          "paperWidthPx": 591,
          "renderWidthPx": 591,
          "nominalWidthMm": 77
        },
        {
          "key": "luck_a4_roll_107mm",
          "label": "107 mm roll",
          "paperMode": "plain",
          "paperWidthPx": 832,
          "renderWidthPx": 832,
          "nominalWidthMm": 107
        },
        {
          "key": "luck_a4_roll_148mm",
          "label": "148 mm roll",
          "paperMode": "plain",
          "paperWidthPx": 1184,
          "renderWidthPx": 1184,
          "nominalWidthMm": 148
        },
        {
          "key": "luck_a4_roll_210mm",
          "label": "210 mm roll",
          "paperMode": "plain",
          "paperWidthPx": 1616,
          "renderWidthPx": 1616,
          "nominalWidthMm": 210
        },
        {
          "key": "tag_1648r",
          "label": "Tag",
          "paperMode": "tag",
          "paperWidthPx": 1648,
          "renderWidthPx": 1648
        },
        {
          "key": "blacktag_1648r",
          "label": "Black mark",
          "paperMode": "black_tag",
          "paperWidthPx": 1648,
          "renderWidthPx": 1648
        },
        {
          "key": "luck_a4_folder_a4",
          "label": "A4 sheet",
          "paperMode": "folder",
          "paperWidthPx": 1616,
          "renderWidthPx": 1616,
          "renderHeightPx": 2300,
          "nominalWidthMm": 210,
          "standardFormat": "a4"
        },
        {
          "key": "luck_a4_folder_a5",
          "label": "A5 sheet",
          "paperMode": "folder",
          "paperWidthPx": 1108,
          "renderWidthPx": 1108,
          "renderHeightPx": 1616,
          "nominalWidthMm": 148,
          "standardFormat": "a5"
        },
        {
          "key": "luck_a4_folder_letter",
          "label": "Letter sheet",
          "paperMode": "folder",
          "paperWidthPx": 1648,
          "renderWidthPx": 1648,
          "renderHeightPx": 2160,
          "nominalWidthMm": 216,
          "standardFormat": "letter"
        },
        {
          "key": "luck_a4_folder_legal",
          "label": "Legal sheet",
          "paperMode": "folder",
          "paperWidthPx": 1648,
          "renderWidthPx": 1648,
          "renderHeightPx": 2768,
          "nominalWidthMm": 216,
          "standardFormat": "legal"
        },
        {
          "key": "tattoo_1648r",
          "label": "Tattoo",
          "paperMode": "tattoo",
          "paperWidthPx": 1648,
          "renderWidthPx": 1648
        }
      ]
    }
  },
  {
    "modelKey": "toprint_hprt_esc_p11",
    "profileKey": "toprint_hprt_esc_p11",
    "family": "toprint_hprt_esc",
    "variant": "zl1",
    "originIds": [
      "com.fyhd.toprint"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "substrings": [
          "P11"
        ],
        "namePattern": {
          "source": "^(?:(?!.*(?:LE)).*(?:P11).*)$",
          "flags": "s",
          "caseSensitive": true
        }
      }
    ],
    "useSpp": true,
    "dpi": 203,
    "widthDots": 88,
    "canPrintLabel": true,
    "continuous": false
  },
  {
    "modelKey": "toprint_hprt_esc_yhk",
    "profileKey": "toprint_hprt_esc_yhk",
    "family": "toprint_hprt_esc",
    "variant": "zl1",
    "originIds": [
      "com.fyhd.toprint"
    ],
    "whitespaceMode": "preserve",
    "detections": [
      {
        "substrings": [
          "YHK"
        ],
        "namePattern": {
          "source": "^(?:(?!.*(?:LE)).*(?:YHK).*)$",
          "flags": "s",
          "caseSensitive": true
        }
      }
    ],
    "useSpp": true,
    "dpi": 203,
    "widthDots": 376,
    "canPrintLabel": false,
    "continuous": true
  }
];
