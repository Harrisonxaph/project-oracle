export default [
  [
    {
      "line": "today = 20",
      "values": {
        "today": 20
      },
      "types": {
        "today": "int"
      },
      "output": ""
    },
    {
      "line": "guess = 21.5",
      "values": {
        "today": 20,
        "guess": 21.5
      },
      "types": {
        "today": "int",
        "guess": "float"
      },
      "output": ""
    },
    {
      "line": "print(guess)",
      "values": {
        "today": 20,
        "guess": 21.5
      },
      "types": {
        "today": "int",
        "guess": "float"
      },
      "output": "21.5"
    }
  ],
  [
    {
      "line": "temperatures = [12, 14, 16, 18, 20]",
      "values": {
        "temperatures": [
          12,
          14,
          16,
          18,
          20
        ]
      },
      "types": {
        "temperatures": "list"
      },
      "output": ""
    },
    {
      "line": "first = temperatures[0]",
      "values": {
        "temperatures": [
          12,
          14,
          16,
          18,
          20
        ],
        "first": 12
      },
      "types": {
        "temperatures": "list",
        "first": "int"
      },
      "output": ""
    },
    {
      "line": "print(first)",
      "values": {
        "temperatures": [
          12,
          14,
          16,
          18,
          20
        ],
        "first": 12
      },
      "types": {
        "temperatures": "list",
        "first": "int"
      },
      "output": "12"
    }
  ],
  [
    {
      "line": "temperatures = [12, 14, 16, 18, 20]",
      "values": {
        "temperatures": [
          12,
          14,
          16,
          18,
          20
        ]
      },
      "types": {
        "temperatures": "list"
      },
      "output": ""
    },
    {
      "line": "prediction = temperatures[-1]",
      "values": {
        "temperatures": [
          12,
          14,
          16,
          18,
          20
        ],
        "prediction": 20
      },
      "types": {
        "temperatures": "list",
        "prediction": "int"
      },
      "output": ""
    },
    {
      "line": "print(prediction)",
      "values": {
        "temperatures": [
          12,
          14,
          16,
          18,
          20
        ],
        "prediction": 20
      },
      "types": {
        "temperatures": "list",
        "prediction": "int"
      },
      "output": "20"
    }
  ],
  null,
  null,
  null,
  null,
  [
    {
      "line": "temperatures = [12, 14, 16, 18, 20]",
      "values": {
        "temperatures": [
          12,
          14,
          16,
          18,
          20
        ]
      },
      "types": {
        "temperatures": "list"
      },
      "output": ""
    },
    {
      "line": "total = sum(temperatures)",
      "values": {
        "temperatures": [
          12,
          14,
          16,
          18,
          20
        ],
        "total": 80
      },
      "types": {
        "temperatures": "list",
        "total": "int"
      },
      "output": ""
    },
    {
      "line": "count = len(temperatures)",
      "values": {
        "temperatures": [
          12,
          14,
          16,
          18,
          20
        ],
        "total": 80,
        "count": 5
      },
      "types": {
        "temperatures": "list",
        "total": "int",
        "count": "int"
      },
      "output": ""
    },
    {
      "line": "prediction = total / count",
      "values": {
        "temperatures": [
          12,
          14,
          16,
          18,
          20
        ],
        "total": 80,
        "count": 5,
        "prediction": 16.0
      },
      "types": {
        "temperatures": "list",
        "total": "int",
        "count": "int",
        "prediction": "float"
      },
      "output": ""
    },
    {
      "line": "print(prediction)",
      "values": {
        "temperatures": [
          12,
          14,
          16,
          18,
          20
        ],
        "total": 80,
        "count": 5,
        "prediction": 16.0
      },
      "types": {
        "temperatures": "list",
        "total": "int",
        "count": "int",
        "prediction": "float"
      },
      "output": "16.0"
    }
  ],
  [
    {
      "line": "actual = 21",
      "values": {
        "actual": 21
      },
      "types": {
        "actual": "int"
      },
      "output": ""
    },
    {
      "line": "prediction = 18",
      "values": {
        "actual": 21,
        "prediction": 18
      },
      "types": {
        "actual": "int",
        "prediction": "int"
      },
      "output": ""
    },
    {
      "line": "error = actual - prediction",
      "values": {
        "actual": 21,
        "prediction": 18,
        "error": 3
      },
      "types": {
        "actual": "int",
        "prediction": "int",
        "error": "int"
      },
      "output": ""
    },
    {
      "line": "print(abs(error))",
      "values": {
        "actual": 21,
        "prediction": 18,
        "error": 3
      },
      "types": {
        "actual": "int",
        "prediction": "int",
        "error": "int"
      },
      "output": "3"
    }
  ],
  null,
  null,
  [
    {
      "line": "temperatures = [12, 14, 16, 18, 20]",
      "values": {
        "temperatures": [
          12,
          14,
          16,
          18,
          20
        ]
      },
      "types": {
        "temperatures": "list"
      },
      "output": ""
    },
    {
      "line": "recent = temperatures[-3:]",
      "values": {
        "temperatures": [
          12,
          14,
          16,
          18,
          20
        ],
        "recent": [
          16,
          18,
          20
        ]
      },
      "types": {
        "temperatures": "list",
        "recent": "list"
      },
      "output": ""
    },
    {
      "line": "total = sum(recent)",
      "values": {
        "temperatures": [
          12,
          14,
          16,
          18,
          20
        ],
        "recent": [
          16,
          18,
          20
        ],
        "total": 54
      },
      "types": {
        "temperatures": "list",
        "recent": "list",
        "total": "int"
      },
      "output": ""
    },
    {
      "line": "count = len(recent)",
      "values": {
        "temperatures": [
          12,
          14,
          16,
          18,
          20
        ],
        "recent": [
          16,
          18,
          20
        ],
        "total": 54,
        "count": 3
      },
      "types": {
        "temperatures": "list",
        "recent": "list",
        "total": "int",
        "count": "int"
      },
      "output": ""
    },
    {
      "line": "prediction = total / count",
      "values": {
        "temperatures": [
          12,
          14,
          16,
          18,
          20
        ],
        "recent": [
          16,
          18,
          20
        ],
        "total": 54,
        "count": 3,
        "prediction": 18.0
      },
      "types": {
        "temperatures": "list",
        "recent": "list",
        "total": "int",
        "count": "int",
        "prediction": "float"
      },
      "output": ""
    },
    {
      "line": "print(prediction)",
      "values": {
        "temperatures": [
          12,
          14,
          16,
          18,
          20
        ],
        "recent": [
          16,
          18,
          20
        ],
        "total": 54,
        "count": 3,
        "prediction": 18.0
      },
      "types": {
        "temperatures": "list",
        "recent": "list",
        "total": "int",
        "count": "int",
        "prediction": "float"
      },
      "output": "18.0"
    }
  ],
  null,
  [
    {
      "line": "temperatures = [12, 14, 16, 18, 20]",
      "number": 1,
      "values": {
        "temperatures": [
          12,
          14,
          16,
          18,
          20
        ]
      },
      "types": {
        "temperatures": "list"
      },
      "output": ""
    },
    {
      "line": "for stop in [3, 4, 5]:",
      "number": 2,
      "values": {
        "temperatures": [
          12,
          14,
          16,
          18,
          20
        ],
        "stop": 3
      },
      "types": {
        "temperatures": "list",
        "stop": "int"
      },
      "output": ""
    },
    {
      "line": "    recent = temperatures[stop - 3:stop]",
      "number": 3,
      "values": {
        "temperatures": [
          12,
          14,
          16,
          18,
          20
        ],
        "stop": 3,
        "recent": [
          12,
          14,
          16
        ]
      },
      "types": {
        "temperatures": "list",
        "stop": "int",
        "recent": "list"
      },
      "output": ""
    },
    {
      "line": "    prediction = sum(recent) / len(recent)",
      "number": 4,
      "values": {
        "temperatures": [
          12,
          14,
          16,
          18,
          20
        ],
        "stop": 3,
        "recent": [
          12,
          14,
          16
        ],
        "prediction": 14.0
      },
      "types": {
        "temperatures": "list",
        "stop": "int",
        "recent": "list",
        "prediction": "float"
      },
      "output": ""
    },
    {
      "line": "    print(prediction)",
      "number": 5,
      "values": {
        "temperatures": [
          12,
          14,
          16,
          18,
          20
        ],
        "stop": 3,
        "recent": [
          12,
          14,
          16
        ],
        "prediction": 14.0
      },
      "types": {
        "temperatures": "list",
        "stop": "int",
        "recent": "list",
        "prediction": "float"
      },
      "output": "14.0"
    },
    {
      "line": "for stop in [3, 4, 5]:",
      "number": 2,
      "values": {
        "temperatures": [
          12,
          14,
          16,
          18,
          20
        ],
        "stop": 4,
        "recent": [
          12,
          14,
          16
        ],
        "prediction": 14.0
      },
      "types": {
        "temperatures": "list",
        "stop": "int",
        "recent": "list",
        "prediction": "float"
      },
      "output": "14.0"
    },
    {
      "line": "    recent = temperatures[stop - 3:stop]",
      "number": 3,
      "values": {
        "temperatures": [
          12,
          14,
          16,
          18,
          20
        ],
        "stop": 4,
        "recent": [
          14,
          16,
          18
        ],
        "prediction": 14.0
      },
      "types": {
        "temperatures": "list",
        "stop": "int",
        "recent": "list",
        "prediction": "float"
      },
      "output": "14.0"
    },
    {
      "line": "    prediction = sum(recent) / len(recent)",
      "number": 4,
      "values": {
        "temperatures": [
          12,
          14,
          16,
          18,
          20
        ],
        "stop": 4,
        "recent": [
          14,
          16,
          18
        ],
        "prediction": 16.0
      },
      "types": {
        "temperatures": "list",
        "stop": "int",
        "recent": "list",
        "prediction": "float"
      },
      "output": "14.0"
    },
    {
      "line": "    print(prediction)",
      "number": 5,
      "values": {
        "temperatures": [
          12,
          14,
          16,
          18,
          20
        ],
        "stop": 4,
        "recent": [
          14,
          16,
          18
        ],
        "prediction": 16.0
      },
      "types": {
        "temperatures": "list",
        "stop": "int",
        "recent": "list",
        "prediction": "float"
      },
      "output": "14.0\n16.0"
    },
    {
      "line": "for stop in [3, 4, 5]:",
      "number": 2,
      "values": {
        "temperatures": [
          12,
          14,
          16,
          18,
          20
        ],
        "stop": 5,
        "recent": [
          14,
          16,
          18
        ],
        "prediction": 16.0
      },
      "types": {
        "temperatures": "list",
        "stop": "int",
        "recent": "list",
        "prediction": "float"
      },
      "output": "14.0\n16.0"
    },
    {
      "line": "    recent = temperatures[stop - 3:stop]",
      "number": 3,
      "values": {
        "temperatures": [
          12,
          14,
          16,
          18,
          20
        ],
        "stop": 5,
        "recent": [
          16,
          18,
          20
        ],
        "prediction": 16.0
      },
      "types": {
        "temperatures": "list",
        "stop": "int",
        "recent": "list",
        "prediction": "float"
      },
      "output": "14.0\n16.0"
    },
    {
      "line": "    prediction = sum(recent) / len(recent)",
      "number": 4,
      "values": {
        "temperatures": [
          12,
          14,
          16,
          18,
          20
        ],
        "stop": 5,
        "recent": [
          16,
          18,
          20
        ],
        "prediction": 18.0
      },
      "types": {
        "temperatures": "list",
        "stop": "int",
        "recent": "list",
        "prediction": "float"
      },
      "output": "14.0\n16.0"
    },
    {
      "line": "    print(prediction)",
      "number": 5,
      "values": {
        "temperatures": [
          12,
          14,
          16,
          18,
          20
        ],
        "stop": 5,
        "recent": [
          16,
          18,
          20
        ],
        "prediction": 18.0
      },
      "types": {
        "temperatures": "list",
        "stop": "int",
        "recent": "list",
        "prediction": "float"
      },
      "output": "14.0\n16.0\n18.0"
    },
    {
      "line": "for stop in [3, 4, 5]:",
      "number": 2,
      "values": {
        "temperatures": [
          12,
          14,
          16,
          18,
          20
        ],
        "stop": 5,
        "recent": [
          16,
          18,
          20
        ],
        "prediction": 18.0
      },
      "types": {
        "temperatures": "list",
        "stop": "int",
        "recent": "list",
        "prediction": "float"
      },
      "output": "14.0\n16.0\n18.0"
    }
  ],
  [
    {
      "line": "recent = [16, 18, 20]",
      "values": {
        "recent": [
          16,
          18,
          20
        ]
      },
      "types": {
        "recent": "list"
      },
      "output": ""
    },
    {
      "line": "weights = [1, 2, 3]",
      "values": {
        "recent": [
          16,
          18,
          20
        ],
        "weights": [
          1,
          2,
          3
        ]
      },
      "types": {
        "recent": "list",
        "weights": "list"
      },
      "output": ""
    },
    {
      "line": "total = recent[0] * weights[0]",
      "values": {
        "recent": [
          16,
          18,
          20
        ],
        "weights": [
          1,
          2,
          3
        ],
        "total": 16
      },
      "types": {
        "recent": "list",
        "weights": "list",
        "total": "int"
      },
      "output": ""
    },
    {
      "line": "total = total + recent[1] * weights[1]",
      "values": {
        "recent": [
          16,
          18,
          20
        ],
        "weights": [
          1,
          2,
          3
        ],
        "total": 52
      },
      "types": {
        "recent": "list",
        "weights": "list",
        "total": "int"
      },
      "output": ""
    },
    {
      "line": "total = total + recent[2] * weights[2]",
      "values": {
        "recent": [
          16,
          18,
          20
        ],
        "weights": [
          1,
          2,
          3
        ],
        "total": 112
      },
      "types": {
        "recent": "list",
        "weights": "list",
        "total": "int"
      },
      "output": ""
    },
    {
      "line": "prediction = total / sum(weights)",
      "values": {
        "recent": [
          16,
          18,
          20
        ],
        "weights": [
          1,
          2,
          3
        ],
        "total": 112,
        "prediction": 18.666666666666668
      },
      "types": {
        "recent": "list",
        "weights": "list",
        "total": "int",
        "prediction": "float"
      },
      "output": ""
    },
    {
      "line": "print(prediction)",
      "values": {
        "recent": [
          16,
          18,
          20
        ],
        "weights": [
          1,
          2,
          3
        ],
        "total": 112,
        "prediction": 18.666666666666668
      },
      "types": {
        "recent": "list",
        "weights": "list",
        "total": "int",
        "prediction": "float"
      },
      "output": "18.666666666666668"
    }
  ]
]
