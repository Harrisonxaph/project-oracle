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
  ],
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
      "line": "previous = temperatures[-2]",
      "values": {
        "temperatures": [
          12,
          14,
          16,
          18,
          20
        ],
        "previous": 18
      },
      "types": {
        "temperatures": "list",
        "previous": "int"
      },
      "output": ""
    },
    {
      "line": "latest = temperatures[-1]",
      "values": {
        "temperatures": [
          12,
          14,
          16,
          18,
          20
        ],
        "previous": 18,
        "latest": 20
      },
      "types": {
        "temperatures": "list",
        "previous": "int",
        "latest": "int"
      },
      "output": ""
    },
    {
      "line": "change = latest - previous",
      "values": {
        "temperatures": [
          12,
          14,
          16,
          18,
          20
        ],
        "previous": 18,
        "latest": 20,
        "change": 2
      },
      "types": {
        "temperatures": "list",
        "previous": "int",
        "latest": "int",
        "change": "int"
      },
      "output": ""
    },
    {
      "line": "prediction = latest + change",
      "values": {
        "temperatures": [
          12,
          14,
          16,
          18,
          20
        ],
        "previous": 18,
        "latest": 20,
        "change": 2,
        "prediction": 22
      },
      "types": {
        "temperatures": "list",
        "previous": "int",
        "latest": "int",
        "change": "int",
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
        "previous": 18,
        "latest": 20,
        "change": 2,
        "prediction": 22
      },
      "types": {
        "temperatures": "list",
        "previous": "int",
        "latest": "int",
        "change": "int",
        "prediction": "int"
      },
      "output": "22"
    }
  ],
  null,
  [
    {
      "number": 1,
      "line": "change = -2",
      "values": {
        "change": -2
      },
      "types": {
        "change": "int"
      },
      "scope": "<module>",
      "event": "line",
      "result": null,
      "output": "",
      "source": [
        "change = -2",
        "falling = change < 0",
        "if falling:",
        "    print(\"Cooling\")",
        "else:",
        "    print(\"Flat or warming\")"
      ]
    },
    {
      "number": 2,
      "line": "falling = change < 0",
      "values": {
        "change": -2,
        "falling": true
      },
      "types": {
        "change": "int",
        "falling": "bool"
      },
      "scope": "<module>",
      "event": "line",
      "result": null,
      "output": ""
    },
    {
      "number": 3,
      "line": "if falling:",
      "values": {
        "change": -2,
        "falling": true
      },
      "types": {
        "change": "int",
        "falling": "bool"
      },
      "scope": "<module>",
      "event": "line",
      "result": null,
      "output": ""
    },
    {
      "number": 4,
      "line": "    print(\"Cooling\")",
      "values": {
        "change": -2,
        "falling": true
      },
      "types": {
        "change": "int",
        "falling": "bool"
      },
      "scope": "<module>",
      "event": "line",
      "result": null,
      "output": "Cooling"
    }
  ],
  [
    {
      "number": 1,
      "line": "def forecast(previous, latest):",
      "values": {
        "forecast": "forecast"
      },
      "types": {
        "forecast": "function"
      },
      "scope": "<module>",
      "event": "line",
      "result": null,
      "output": "",
      "source": [
        "def forecast(previous, latest):",
        "    change = latest - previous",
        "    return latest + change",
        "prediction = forecast(18, 20)",
        "print(prediction)"
      ]
    },
    {
      "number": 4,
      "line": "prediction = forecast(18, 20)",
      "values": {
        "previous": 18,
        "latest": 20
      },
      "types": {
        "previous": "int",
        "latest": "int"
      },
      "scope": "forecast",
      "event": "call",
      "result": null,
      "output": ""
    },
    {
      "number": 2,
      "line": "    change = latest - previous",
      "values": {
        "previous": 18,
        "latest": 20,
        "change": 2
      },
      "types": {
        "previous": "int",
        "latest": "int",
        "change": "int"
      },
      "scope": "forecast",
      "event": "line",
      "result": null,
      "output": ""
    },
    {
      "number": 3,
      "line": "    return latest + change",
      "values": {
        "previous": 18,
        "latest": 20,
        "change": 2
      },
      "types": {
        "previous": "int",
        "latest": "int",
        "change": "int"
      },
      "scope": "forecast",
      "event": "return",
      "result": 22,
      "output": ""
    },
    {
      "number": 4,
      "line": "prediction = forecast(18, 20)",
      "values": {
        "forecast": "forecast",
        "prediction": 22
      },
      "types": {
        "forecast": "function",
        "prediction": "int"
      },
      "scope": "<module>",
      "event": "line",
      "result": null,
      "output": ""
    },
    {
      "number": 5,
      "line": "print(prediction)",
      "values": {
        "forecast": "forecast",
        "prediction": 22
      },
      "types": {
        "forecast": "function",
        "prediction": "int"
      },
      "scope": "<module>",
      "event": "line",
      "result": null,
      "output": "22"
    }
  ],
  null,
  null,
  null,
  null,
  [
    {
      "line": "errors = [2, -2]",
      "values": {
        "errors": [
          2,
          -2
        ]
      },
      "types": {
        "errors": "list"
      },
      "output": ""
    },
    {
      "line": "bias = sum(errors) / len(errors)",
      "values": {
        "errors": [
          2,
          -2
        ],
        "bias": 0.0
      },
      "types": {
        "errors": "list",
        "bias": "float"
      },
      "output": ""
    },
    {
      "line": "first = abs(errors[0])",
      "values": {
        "errors": [
          2,
          -2
        ],
        "bias": 0.0,
        "first": 2
      },
      "types": {
        "errors": "list",
        "bias": "float",
        "first": "int"
      },
      "output": ""
    },
    {
      "line": "second = abs(errors[1])",
      "values": {
        "errors": [
          2,
          -2
        ],
        "bias": 0.0,
        "first": 2,
        "second": 2
      },
      "types": {
        "errors": "list",
        "bias": "float",
        "first": "int",
        "second": "int"
      },
      "output": ""
    },
    {
      "line": "mae = (first + second) / len(errors)",
      "values": {
        "errors": [
          2,
          -2
        ],
        "bias": 0.0,
        "first": 2,
        "second": 2,
        "mae": 2.0
      },
      "types": {
        "errors": "list",
        "bias": "float",
        "first": "int",
        "second": "int",
        "mae": "float"
      },
      "output": ""
    },
    {
      "line": "print(mae)",
      "values": {
        "errors": [
          2,
          -2
        ],
        "bias": 0.0,
        "first": 2,
        "second": 2,
        "mae": 2.0
      },
      "types": {
        "errors": "list",
        "bias": "float",
        "first": "int",
        "second": "int",
        "mae": "float"
      },
      "output": "2.0"
    }
  ],
  [
    {
      "line": "import math",
      "values": {
        "math": "math"
      },
      "types": {
        "math": "module"
      },
      "output": ""
    },
    {
      "line": "errors = [2, -2]",
      "values": {
        "math": "math",
        "errors": [
          2,
          -2
        ]
      },
      "types": {
        "math": "module",
        "errors": "list"
      },
      "output": ""
    },
    {
      "line": "first = errors[0] ** 2",
      "values": {
        "math": "math",
        "errors": [
          2,
          -2
        ],
        "first": 4
      },
      "types": {
        "math": "module",
        "errors": "list",
        "first": "int"
      },
      "output": ""
    },
    {
      "line": "second = errors[1] ** 2",
      "values": {
        "math": "math",
        "errors": [
          2,
          -2
        ],
        "first": 4,
        "second": 4
      },
      "types": {
        "math": "module",
        "errors": "list",
        "first": "int",
        "second": "int"
      },
      "output": ""
    },
    {
      "line": "mse = (first + second) / len(errors)",
      "values": {
        "math": "math",
        "errors": [
          2,
          -2
        ],
        "first": 4,
        "second": 4,
        "mse": 4.0
      },
      "types": {
        "math": "module",
        "errors": "list",
        "first": "int",
        "second": "int",
        "mse": "float"
      },
      "output": ""
    },
    {
      "line": "rmse = math.sqrt(mse)",
      "values": {
        "math": "math",
        "errors": [
          2,
          -2
        ],
        "first": 4,
        "second": 4,
        "mse": 4.0,
        "rmse": 2.0
      },
      "types": {
        "math": "module",
        "errors": "list",
        "first": "int",
        "second": "int",
        "mse": "float",
        "rmse": "float"
      },
      "output": ""
    },
    {
      "line": "print(rmse)",
      "values": {
        "math": "math",
        "errors": [
          2,
          -2
        ],
        "first": 4,
        "second": 4,
        "mse": 4.0,
        "rmse": 2.0
      },
      "types": {
        "math": "module",
        "errors": "list",
        "first": "int",
        "second": "int",
        "mse": "float",
        "rmse": "float"
      },
      "output": "2.0"
    }
  ],
  null,
  [
    {
      "line": "import numpy as np",
      "values": {
        "np": "numpy"
      },
      "types": {
        "np": "module"
      },
      "output": "",
      "version": "2.3.5"
    },
    {
      "line": "actual = np.array([20, 20, 20, 20])",
      "values": {
        "np": "numpy",
        "actual": [
          20,
          20,
          20,
          20
        ]
      },
      "types": {
        "np": "module",
        "actual": "ndarray"
      },
      "output": ""
    },
    {
      "line": "forecast = np.array([20, 20, 20, 14])",
      "values": {
        "np": "numpy",
        "actual": [
          20,
          20,
          20,
          20
        ],
        "forecast": [
          20,
          20,
          20,
          14
        ]
      },
      "types": {
        "np": "module",
        "actual": "ndarray",
        "forecast": "ndarray"
      },
      "output": ""
    },
    {
      "line": "errors = actual - forecast",
      "values": {
        "np": "numpy",
        "actual": [
          20,
          20,
          20,
          20
        ],
        "forecast": [
          20,
          20,
          20,
          14
        ],
        "errors": [
          0,
          0,
          0,
          6
        ]
      },
      "types": {
        "np": "module",
        "actual": "ndarray",
        "forecast": "ndarray",
        "errors": "ndarray"
      },
      "output": ""
    },
    {
      "line": "bias = np.mean(errors)",
      "values": {
        "np": "numpy",
        "actual": [
          20,
          20,
          20,
          20
        ],
        "forecast": [
          20,
          20,
          20,
          14
        ],
        "errors": [
          0,
          0,
          0,
          6
        ],
        "bias": 1.5
      },
      "types": {
        "np": "module",
        "actual": "ndarray",
        "forecast": "ndarray",
        "errors": "ndarray",
        "bias": "float64"
      },
      "output": ""
    },
    {
      "line": "mae = np.mean(np.abs(errors))",
      "values": {
        "np": "numpy",
        "actual": [
          20,
          20,
          20,
          20
        ],
        "forecast": [
          20,
          20,
          20,
          14
        ],
        "errors": [
          0,
          0,
          0,
          6
        ],
        "bias": 1.5,
        "mae": 1.5
      },
      "types": {
        "np": "module",
        "actual": "ndarray",
        "forecast": "ndarray",
        "errors": "ndarray",
        "bias": "float64",
        "mae": "float64"
      },
      "output": ""
    },
    {
      "line": "mse = np.mean(errors ** 2)",
      "values": {
        "np": "numpy",
        "actual": [
          20,
          20,
          20,
          20
        ],
        "forecast": [
          20,
          20,
          20,
          14
        ],
        "errors": [
          0,
          0,
          0,
          6
        ],
        "bias": 1.5,
        "mae": 1.5,
        "mse": 9.0
      },
      "types": {
        "np": "module",
        "actual": "ndarray",
        "forecast": "ndarray",
        "errors": "ndarray",
        "bias": "float64",
        "mae": "float64",
        "mse": "float64"
      },
      "output": ""
    },
    {
      "line": "rmse = np.sqrt(mse)",
      "values": {
        "np": "numpy",
        "actual": [
          20,
          20,
          20,
          20
        ],
        "forecast": [
          20,
          20,
          20,
          14
        ],
        "errors": [
          0,
          0,
          0,
          6
        ],
        "bias": 1.5,
        "mae": 1.5,
        "mse": 9.0,
        "rmse": 3.0
      },
      "types": {
        "np": "module",
        "actual": "ndarray",
        "forecast": "ndarray",
        "errors": "ndarray",
        "bias": "float64",
        "mae": "float64",
        "mse": "float64",
        "rmse": "float64"
      },
      "output": ""
    },
    {
      "line": "print(rmse)",
      "values": {
        "np": "numpy",
        "actual": [
          20,
          20,
          20,
          20
        ],
        "forecast": [
          20,
          20,
          20,
          14
        ],
        "errors": [
          0,
          0,
          0,
          6
        ],
        "bias": 1.5,
        "mae": 1.5,
        "mse": 9.0,
        "rmse": 3.0
      },
      "types": {
        "np": "module",
        "actual": "ndarray",
        "forecast": "ndarray",
        "errors": "ndarray",
        "bias": "float64",
        "mae": "float64",
        "mse": "float64",
        "rmse": "float64"
      },
      "output": "3.0"
    }
  ],
  null,
  null,
  null,
  [
    {
      "line": "import datetime",
      "values": {
        "datetime": "datetime"
      },
      "types": {
        "datetime": "module"
      },
      "output": ""
    },
    {
      "line": "first = datetime.date.fromisoformat(\"2025-01-02\")",
      "values": {
        "datetime": "datetime",
        "first": "2025-01-02"
      },
      "types": {
        "datetime": "module",
        "first": "date"
      },
      "output": ""
    },
    {
      "line": "next_day = datetime.date.fromisoformat(\"2025-01-04\")",
      "values": {
        "datetime": "datetime",
        "first": "2025-01-02",
        "next_day": "2025-01-04"
      },
      "types": {
        "datetime": "module",
        "first": "date",
        "next_day": "date"
      },
      "output": ""
    },
    {
      "line": "gap = next_day - first",
      "values": {
        "datetime": "datetime",
        "first": "2025-01-02",
        "next_day": "2025-01-04",
        "gap": "2 days, 0:00:00"
      },
      "types": {
        "datetime": "module",
        "first": "date",
        "next_day": "date",
        "gap": "timedelta"
      },
      "output": ""
    },
    {
      "line": "print(gap.days)",
      "values": {
        "datetime": "datetime",
        "first": "2025-01-02",
        "next_day": "2025-01-04",
        "gap": "2 days, 0:00:00"
      },
      "types": {
        "datetime": "module",
        "first": "date",
        "next_day": "date",
        "gap": "timedelta"
      },
      "output": "2"
    }
  ],
  [
    {
      "line": "import pandas as pd",
      "values": {
        "pd": "pandas"
      },
      "types": {
        "pd": "module"
      },
      "output": "",
      "pandas": "2.2.3"
    },
    {
      "line": "days = [\"2025-01-04\", \"2025-01-01\", \"2025-01-02\", \"2025-01-04\"]",
      "values": {
        "pd": "pandas",
        "days": [
          "2025-01-04",
          "2025-01-01",
          "2025-01-02",
          "2025-01-04"
        ]
      },
      "types": {
        "pd": "module",
        "days": "list"
      },
      "output": ""
    },
    {
      "line": "values = [8, 0, 4, 8]",
      "values": {
        "pd": "pandas",
        "days": [
          "2025-01-04",
          "2025-01-01",
          "2025-01-02",
          "2025-01-04"
        ],
        "values": [
          8,
          0,
          4,
          8
        ]
      },
      "types": {
        "pd": "module",
        "days": "list",
        "values": "list"
      },
      "output": ""
    },
    {
      "line": "data = {\"day\": days, \"temp\": values}",
      "values": {
        "pd": "pandas",
        "days": [
          "2025-01-04",
          "2025-01-01",
          "2025-01-02",
          "2025-01-04"
        ],
        "values": [
          8,
          0,
          4,
          8
        ],
        "data": {
          "day": [
            "2025-01-04",
            "2025-01-01",
            "2025-01-02",
            "2025-01-04"
          ],
          "temp": [
            8,
            0,
            4,
            8
          ]
        }
      },
      "types": {
        "pd": "module",
        "days": "list",
        "values": "list",
        "data": "dict"
      },
      "output": ""
    },
    {
      "line": "log = pd.DataFrame(data)",
      "values": {
        "pd": "pandas",
        "days": [
          "2025-01-04",
          "2025-01-01",
          "2025-01-02",
          "2025-01-04"
        ],
        "values": [
          8,
          0,
          4,
          8
        ],
        "data": {
          "day": [
            "2025-01-04",
            "2025-01-01",
            "2025-01-02",
            "2025-01-04"
          ],
          "temp": [
            8,
            0,
            4,
            8
          ]
        },
        "log": {
          "columns": [
            "day",
            "temp"
          ],
          "rows": [
            [
              "0",
              "2025-01-04",
              8
            ],
            [
              "1",
              "2025-01-01",
              0
            ],
            [
              "2",
              "2025-01-02",
              4
            ],
            [
              "3",
              "2025-01-04",
              8
            ]
          ]
        }
      },
      "types": {
        "pd": "module",
        "days": "list",
        "values": "list",
        "data": "dict",
        "log": "DataFrame"
      },
      "output": ""
    },
    {
      "line": "print(log)",
      "values": {
        "pd": "pandas",
        "days": [
          "2025-01-04",
          "2025-01-01",
          "2025-01-02",
          "2025-01-04"
        ],
        "values": [
          8,
          0,
          4,
          8
        ],
        "data": {
          "day": [
            "2025-01-04",
            "2025-01-01",
            "2025-01-02",
            "2025-01-04"
          ],
          "temp": [
            8,
            0,
            4,
            8
          ]
        },
        "log": {
          "columns": [
            "day",
            "temp"
          ],
          "rows": [
            [
              "0",
              "2025-01-04",
              8
            ],
            [
              "1",
              "2025-01-01",
              0
            ],
            [
              "2",
              "2025-01-02",
              4
            ],
            [
              "3",
              "2025-01-04",
              8
            ]
          ]
        }
      },
      "types": {
        "pd": "module",
        "days": "list",
        "values": "list",
        "data": "dict",
        "log": "DataFrame"
      },
      "output": "day  temp\n0  2025-01-04     8\n1  2025-01-01     0\n2  2025-01-02     4\n3  2025-01-04     8"
    }
  ],
  [
    {
      "line": "log[\"day\"] = pd.to_datetime(log[\"day\"])",
      "values": {
        "pd": "pandas",
        "log": {
          "columns": [
            "day",
            "temp"
          ],
          "rows": [
            [
              "0",
              "2025-01-04",
              8
            ],
            [
              "1",
              "2025-01-01",
              0
            ],
            [
              "2",
              "2025-01-02",
              4
            ],
            [
              "3",
              "2025-01-04",
              8
            ]
          ]
        }
      },
      "types": {
        "pd": "module",
        "log": "DataFrame"
      },
      "output": "",
      "initial": {
        "values": {
          "pd": "pandas",
          "log": {
            "columns": [
              "day",
              "temp"
            ],
            "rows": [
              [
                "0",
                "2025-01-04",
                8
              ],
              [
                "1",
                "2025-01-01",
                0
              ],
              [
                "2",
                "2025-01-02",
                4
              ],
              [
                "3",
                "2025-01-04",
                8
              ]
            ]
          }
        },
        "types": {
          "pd": "module",
          "log": "DataFrame"
        }
      },
      "pandas": "2.2.3"
    },
    {
      "line": "unique = log.drop_duplicates()",
      "values": {
        "pd": "pandas",
        "log": {
          "columns": [
            "day",
            "temp"
          ],
          "rows": [
            [
              "0",
              "2025-01-04",
              8
            ],
            [
              "1",
              "2025-01-01",
              0
            ],
            [
              "2",
              "2025-01-02",
              4
            ],
            [
              "3",
              "2025-01-04",
              8
            ]
          ]
        },
        "unique": {
          "columns": [
            "day",
            "temp"
          ],
          "rows": [
            [
              "0",
              "2025-01-04",
              8
            ],
            [
              "1",
              "2025-01-01",
              0
            ],
            [
              "2",
              "2025-01-02",
              4
            ]
          ]
        }
      },
      "types": {
        "pd": "module",
        "log": "DataFrame",
        "unique": "DataFrame"
      },
      "output": ""
    },
    {
      "line": "indexed = unique.set_index(\"day\")",
      "values": {
        "pd": "pandas",
        "log": {
          "columns": [
            "day",
            "temp"
          ],
          "rows": [
            [
              "0",
              "2025-01-04",
              8
            ],
            [
              "1",
              "2025-01-01",
              0
            ],
            [
              "2",
              "2025-01-02",
              4
            ],
            [
              "3",
              "2025-01-04",
              8
            ]
          ]
        },
        "unique": {
          "columns": [
            "day",
            "temp"
          ],
          "rows": [
            [
              "0",
              "2025-01-04",
              8
            ],
            [
              "1",
              "2025-01-01",
              0
            ],
            [
              "2",
              "2025-01-02",
              4
            ]
          ]
        },
        "indexed": {
          "columns": [
            "temp"
          ],
          "rows": [
            [
              "2025-01-04",
              8
            ],
            [
              "2025-01-01",
              0
            ],
            [
              "2025-01-02",
              4
            ]
          ]
        }
      },
      "types": {
        "pd": "module",
        "log": "DataFrame",
        "unique": "DataFrame",
        "indexed": "DataFrame"
      },
      "output": ""
    },
    {
      "line": "ordered = indexed.sort_index()",
      "values": {
        "pd": "pandas",
        "log": {
          "columns": [
            "day",
            "temp"
          ],
          "rows": [
            [
              "0",
              "2025-01-04",
              8
            ],
            [
              "1",
              "2025-01-01",
              0
            ],
            [
              "2",
              "2025-01-02",
              4
            ],
            [
              "3",
              "2025-01-04",
              8
            ]
          ]
        },
        "unique": {
          "columns": [
            "day",
            "temp"
          ],
          "rows": [
            [
              "0",
              "2025-01-04",
              8
            ],
            [
              "1",
              "2025-01-01",
              0
            ],
            [
              "2",
              "2025-01-02",
              4
            ]
          ]
        },
        "indexed": {
          "columns": [
            "temp"
          ],
          "rows": [
            [
              "2025-01-04",
              8
            ],
            [
              "2025-01-01",
              0
            ],
            [
              "2025-01-02",
              4
            ]
          ]
        },
        "ordered": {
          "columns": [
            "temp"
          ],
          "rows": [
            [
              "2025-01-01",
              0
            ],
            [
              "2025-01-02",
              4
            ],
            [
              "2025-01-04",
              8
            ]
          ]
        }
      },
      "types": {
        "pd": "module",
        "log": "DataFrame",
        "unique": "DataFrame",
        "indexed": "DataFrame",
        "ordered": "DataFrame"
      },
      "output": ""
    },
    {
      "line": "print(ordered)",
      "values": {
        "pd": "pandas",
        "log": {
          "columns": [
            "day",
            "temp"
          ],
          "rows": [
            [
              "0",
              "2025-01-04",
              8
            ],
            [
              "1",
              "2025-01-01",
              0
            ],
            [
              "2",
              "2025-01-02",
              4
            ],
            [
              "3",
              "2025-01-04",
              8
            ]
          ]
        },
        "unique": {
          "columns": [
            "day",
            "temp"
          ],
          "rows": [
            [
              "0",
              "2025-01-04",
              8
            ],
            [
              "1",
              "2025-01-01",
              0
            ],
            [
              "2",
              "2025-01-02",
              4
            ]
          ]
        },
        "indexed": {
          "columns": [
            "temp"
          ],
          "rows": [
            [
              "2025-01-04",
              8
            ],
            [
              "2025-01-01",
              0
            ],
            [
              "2025-01-02",
              4
            ]
          ]
        },
        "ordered": {
          "columns": [
            "temp"
          ],
          "rows": [
            [
              "2025-01-01",
              0
            ],
            [
              "2025-01-02",
              4
            ],
            [
              "2025-01-04",
              8
            ]
          ]
        }
      },
      "types": {
        "pd": "module",
        "log": "DataFrame",
        "unique": "DataFrame",
        "indexed": "DataFrame",
        "ordered": "DataFrame"
      },
      "output": "temp\nday             \n2025-01-01     0\n2025-01-02     4\n2025-01-04     8"
    }
  ],
  [
    {
      "line": "daily = ordered.asfreq(\"D\")",
      "values": {
        "ordered": {
          "columns": [
            "temp"
          ],
          "rows": [
            [
              "2025-01-01",
              0
            ],
            [
              "2025-01-02",
              4
            ],
            [
              "2025-01-04",
              8
            ]
          ]
        },
        "daily": {
          "columns": [
            "temp"
          ],
          "rows": [
            [
              "2025-01-01",
              0.0
            ],
            [
              "2025-01-02",
              4.0
            ],
            [
              "2025-01-03",
              null
            ],
            [
              "2025-01-04",
              8.0
            ]
          ]
        }
      },
      "types": {
        "ordered": "DataFrame",
        "daily": "DataFrame"
      },
      "output": "",
      "initial": {
        "values": {
          "ordered": {
            "columns": [
              "temp"
            ],
            "rows": [
              [
                "2025-01-01",
                0
              ],
              [
                "2025-01-02",
                4
              ],
              [
                "2025-01-04",
                8
              ]
            ]
          }
        },
        "types": {
          "ordered": "DataFrame"
        }
      },
      "pandas": "2.2.3"
    },
    {
      "line": "filled = daily.ffill()",
      "values": {
        "ordered": {
          "columns": [
            "temp"
          ],
          "rows": [
            [
              "2025-01-01",
              0
            ],
            [
              "2025-01-02",
              4
            ],
            [
              "2025-01-04",
              8
            ]
          ]
        },
        "daily": {
          "columns": [
            "temp"
          ],
          "rows": [
            [
              "2025-01-01",
              0.0
            ],
            [
              "2025-01-02",
              4.0
            ],
            [
              "2025-01-03",
              null
            ],
            [
              "2025-01-04",
              8.0
            ]
          ]
        },
        "filled": {
          "columns": [
            "temp"
          ],
          "rows": [
            [
              "2025-01-01",
              0.0
            ],
            [
              "2025-01-02",
              4.0
            ],
            [
              "2025-01-03",
              4.0
            ],
            [
              "2025-01-04",
              8.0
            ]
          ]
        }
      },
      "types": {
        "ordered": "DataFrame",
        "daily": "DataFrame",
        "filled": "DataFrame"
      },
      "output": ""
    },
    {
      "line": "print(filled)",
      "values": {
        "ordered": {
          "columns": [
            "temp"
          ],
          "rows": [
            [
              "2025-01-01",
              0
            ],
            [
              "2025-01-02",
              4
            ],
            [
              "2025-01-04",
              8
            ]
          ]
        },
        "daily": {
          "columns": [
            "temp"
          ],
          "rows": [
            [
              "2025-01-01",
              0.0
            ],
            [
              "2025-01-02",
              4.0
            ],
            [
              "2025-01-03",
              null
            ],
            [
              "2025-01-04",
              8.0
            ]
          ]
        },
        "filled": {
          "columns": [
            "temp"
          ],
          "rows": [
            [
              "2025-01-01",
              0.0
            ],
            [
              "2025-01-02",
              4.0
            ],
            [
              "2025-01-03",
              4.0
            ],
            [
              "2025-01-04",
              8.0
            ]
          ]
        }
      },
      "types": {
        "ordered": "DataFrame",
        "daily": "DataFrame",
        "filled": "DataFrame"
      },
      "output": "temp\nday             \n2025-01-01   0.0\n2025-01-02   4.0\n2025-01-03   4.0\n2025-01-04   8.0"
    }
  ],
  [
    {
      "line": "pairs = filled.resample(\"2D\").mean()",
      "values": {
        "filled": {
          "columns": [
            "temp"
          ],
          "rows": [
            [
              "2025-01-01",
              0.0
            ],
            [
              "2025-01-02",
              4.0
            ],
            [
              "2025-01-03",
              4.0
            ],
            [
              "2025-01-04",
              8.0
            ]
          ]
        },
        "daily": {
          "columns": [
            "temp"
          ],
          "rows": [
            [
              "2025-01-01",
              0.0
            ],
            [
              "2025-01-02",
              4.0
            ],
            [
              "2025-01-03",
              null
            ],
            [
              "2025-01-04",
              8.0
            ]
          ]
        },
        "pairs": {
          "columns": [
            "temp"
          ],
          "rows": [
            [
              "2025-01-01",
              2.0
            ],
            [
              "2025-01-03",
              6.0
            ]
          ]
        }
      },
      "types": {
        "filled": "DataFrame",
        "daily": "DataFrame",
        "pairs": "DataFrame"
      },
      "output": "",
      "initial": {
        "values": {
          "filled": {
            "columns": [
              "temp"
            ],
            "rows": [
              [
                "2025-01-01",
                0.0
              ],
              [
                "2025-01-02",
                4.0
              ],
              [
                "2025-01-03",
                4.0
              ],
              [
                "2025-01-04",
                8.0
              ]
            ]
          },
          "daily": {
            "columns": [
              "temp"
            ],
            "rows": [
              [
                "2025-01-01",
                0.0
              ],
              [
                "2025-01-02",
                4.0
              ],
              [
                "2025-01-03",
                null
              ],
              [
                "2025-01-04",
                8.0
              ]
            ]
          }
        },
        "types": {
          "filled": "DataFrame",
          "daily": "DataFrame"
        }
      },
      "pandas": "2.2.3"
    },
    {
      "line": "counts = daily.resample(\"2D\").count()",
      "values": {
        "filled": {
          "columns": [
            "temp"
          ],
          "rows": [
            [
              "2025-01-01",
              0.0
            ],
            [
              "2025-01-02",
              4.0
            ],
            [
              "2025-01-03",
              4.0
            ],
            [
              "2025-01-04",
              8.0
            ]
          ]
        },
        "daily": {
          "columns": [
            "temp"
          ],
          "rows": [
            [
              "2025-01-01",
              0.0
            ],
            [
              "2025-01-02",
              4.0
            ],
            [
              "2025-01-03",
              null
            ],
            [
              "2025-01-04",
              8.0
            ]
          ]
        },
        "pairs": {
          "columns": [
            "temp"
          ],
          "rows": [
            [
              "2025-01-01",
              2.0
            ],
            [
              "2025-01-03",
              6.0
            ]
          ]
        },
        "counts": {
          "columns": [
            "temp"
          ],
          "rows": [
            [
              "2025-01-01",
              2
            ],
            [
              "2025-01-03",
              1
            ]
          ]
        }
      },
      "types": {
        "filled": "DataFrame",
        "daily": "DataFrame",
        "pairs": "DataFrame",
        "counts": "DataFrame"
      },
      "output": ""
    },
    {
      "line": "print(pairs)",
      "values": {
        "filled": {
          "columns": [
            "temp"
          ],
          "rows": [
            [
              "2025-01-01",
              0.0
            ],
            [
              "2025-01-02",
              4.0
            ],
            [
              "2025-01-03",
              4.0
            ],
            [
              "2025-01-04",
              8.0
            ]
          ]
        },
        "daily": {
          "columns": [
            "temp"
          ],
          "rows": [
            [
              "2025-01-01",
              0.0
            ],
            [
              "2025-01-02",
              4.0
            ],
            [
              "2025-01-03",
              null
            ],
            [
              "2025-01-04",
              8.0
            ]
          ]
        },
        "pairs": {
          "columns": [
            "temp"
          ],
          "rows": [
            [
              "2025-01-01",
              2.0
            ],
            [
              "2025-01-03",
              6.0
            ]
          ]
        },
        "counts": {
          "columns": [
            "temp"
          ],
          "rows": [
            [
              "2025-01-01",
              2
            ],
            [
              "2025-01-03",
              1
            ]
          ]
        }
      },
      "types": {
        "filled": "DataFrame",
        "daily": "DataFrame",
        "pairs": "DataFrame",
        "counts": "DataFrame"
      },
      "output": "temp\nday             \n2025-01-01   2.0\n2025-01-03   6.0"
    }
  ],
  null,
  null,
  null,
  null,
  [
    {
      "line": "demand = [4, 8, 6, 5, 5, 9, 7, 6]",
      "values": {
        "demand": [
          4,
          8,
          6,
          5,
          5,
          9,
          7,
          6
        ]
      },
      "types": {
        "demand": "list"
      },
      "output": ""
    },
    {
      "line": "period = 4",
      "values": {
        "demand": [
          4,
          8,
          6,
          5,
          5,
          9,
          7,
          6
        ],
        "period": 4
      },
      "types": {
        "demand": "list",
        "period": "int"
      },
      "output": ""
    },
    {
      "line": "prediction = demand[-period]",
      "values": {
        "demand": [
          4,
          8,
          6,
          5,
          5,
          9,
          7,
          6
        ],
        "period": 4,
        "prediction": 5
      },
      "types": {
        "demand": "list",
        "period": "int",
        "prediction": "int"
      },
      "output": ""
    },
    {
      "line": "print(prediction)",
      "values": {
        "demand": [
          4,
          8,
          6,
          5,
          5,
          9,
          7,
          6
        ],
        "period": 4,
        "prediction": 5
      },
      "types": {
        "demand": "list",
        "period": "int",
        "prediction": "int"
      },
      "output": "5"
    }
  ],
  [
    {
      "line": "days = 7",
      "values": {
        "days": 7
      },
      "types": {
        "days": "int"
      },
      "output": ""
    },
    {
      "line": "hours = 24",
      "values": {
        "days": 7,
        "hours": 24
      },
      "types": {
        "days": "int",
        "hours": "int"
      },
      "output": ""
    },
    {
      "line": "period = days * hours",
      "values": {
        "days": 7,
        "hours": 24,
        "period": 168
      },
      "types": {
        "days": "int",
        "hours": "int",
        "period": "int"
      },
      "output": ""
    },
    {
      "line": "target = 336",
      "values": {
        "days": 7,
        "hours": 24,
        "period": 168,
        "target": 336
      },
      "types": {
        "days": "int",
        "hours": "int",
        "period": "int",
        "target": "int"
      },
      "output": ""
    },
    {
      "line": "source = target - period",
      "values": {
        "days": 7,
        "hours": 24,
        "period": 168,
        "target": 336,
        "source": 168
      },
      "types": {
        "days": "int",
        "hours": "int",
        "period": "int",
        "target": "int",
        "source": "int"
      },
      "output": ""
    },
    {
      "line": "print(source)",
      "values": {
        "days": 7,
        "hours": 24,
        "period": 168,
        "target": 336,
        "source": 168
      },
      "types": {
        "days": "int",
        "hours": "int",
        "period": "int",
        "target": "int",
        "source": "int"
      },
      "output": "168"
    }
  ],
  [
    {
      "line": "trend = 10",
      "values": {
        "trend": 10
      },
      "types": {
        "trend": "int"
      },
      "output": ""
    },
    {
      "line": "daily = 3",
      "values": {
        "trend": 10,
        "daily": 3
      },
      "types": {
        "trend": "int",
        "daily": "int"
      },
      "output": ""
    },
    {
      "line": "weekly = -2",
      "values": {
        "trend": 10,
        "daily": 3,
        "weekly": -2
      },
      "types": {
        "trend": "int",
        "daily": "int",
        "weekly": "int"
      },
      "output": ""
    },
    {
      "line": "actual = 12",
      "values": {
        "trend": 10,
        "daily": 3,
        "weekly": -2,
        "actual": 12
      },
      "types": {
        "trend": "int",
        "daily": "int",
        "weekly": "int",
        "actual": "int"
      },
      "output": ""
    },
    {
      "line": "expected = trend + daily + weekly",
      "values": {
        "trend": 10,
        "daily": 3,
        "weekly": -2,
        "actual": 12,
        "expected": 11
      },
      "types": {
        "trend": "int",
        "daily": "int",
        "weekly": "int",
        "actual": "int",
        "expected": "int"
      },
      "output": ""
    },
    {
      "line": "residual = actual - expected",
      "values": {
        "trend": 10,
        "daily": 3,
        "weekly": -2,
        "actual": 12,
        "expected": 11,
        "residual": 1
      },
      "types": {
        "trend": "int",
        "daily": "int",
        "weekly": "int",
        "actual": "int",
        "expected": "int",
        "residual": "int"
      },
      "output": ""
    },
    {
      "line": "rebuilt = expected + residual",
      "values": {
        "trend": 10,
        "daily": 3,
        "weekly": -2,
        "actual": 12,
        "expected": 11,
        "residual": 1,
        "rebuilt": 12
      },
      "types": {
        "trend": "int",
        "daily": "int",
        "weekly": "int",
        "actual": "int",
        "expected": "int",
        "residual": "int",
        "rebuilt": "int"
      },
      "output": ""
    },
    {
      "line": "print(rebuilt)",
      "values": {
        "trend": 10,
        "daily": 3,
        "weekly": -2,
        "actual": 12,
        "expected": 11,
        "residual": 1,
        "rebuilt": 12
      },
      "types": {
        "trend": "int",
        "daily": "int",
        "weekly": "int",
        "actual": "int",
        "expected": "int",
        "residual": "int",
        "rebuilt": "int"
      },
      "output": "12"
    }
  ],
  null,
  [
    {
      "number": 1,
      "line": "demand = [4, 8, 6]",
      "values": {
        "demand": [
          4,
          8,
          6
        ]
      },
      "types": {
        "demand": "list"
      },
      "scope": "<module>",
      "event": "line",
      "result": null,
      "output": "",
      "source": [
        "demand = [4, 8, 6]",
        "period = 4",
        "if len(demand) >= period:",
        "    prediction = demand[-period]",
        "else:",
        "    prediction = None",
        "print(prediction)"
      ]
    },
    {
      "number": 2,
      "line": "period = 4",
      "values": {
        "demand": [
          4,
          8,
          6
        ],
        "period": 4
      },
      "types": {
        "demand": "list",
        "period": "int"
      },
      "scope": "<module>",
      "event": "line",
      "result": null,
      "output": ""
    },
    {
      "number": 3,
      "line": "if len(demand) >= period:",
      "values": {
        "demand": [
          4,
          8,
          6
        ],
        "period": 4
      },
      "types": {
        "demand": "list",
        "period": "int"
      },
      "scope": "<module>",
      "event": "line",
      "result": null,
      "output": ""
    },
    {
      "number": 6,
      "line": "    prediction = None",
      "values": {
        "demand": [
          4,
          8,
          6
        ],
        "period": 4,
        "prediction": null
      },
      "types": {
        "demand": "list",
        "period": "int",
        "prediction": "NoneType"
      },
      "scope": "<module>",
      "event": "line",
      "result": null,
      "output": ""
    },
    {
      "number": 7,
      "line": "print(prediction)",
      "values": {
        "demand": [
          4,
          8,
          6
        ],
        "period": 4,
        "prediction": null
      },
      "types": {
        "demand": "list",
        "period": "int",
        "prediction": "NoneType"
      },
      "scope": "<module>",
      "event": "line",
      "result": null,
      "output": "None"
    }
  ],
  null,
  null,
  null,
  [
    {
      "line": "orders = [4, 6, 8]",
      "values": {
        "orders": [
          4,
          6,
          8
        ]
      },
      "types": {
        "orders": "list"
      },
      "output": ""
    },
    {
      "line": "stop = 2",
      "values": {
        "orders": [
          4,
          6,
          8
        ],
        "stop": 2
      },
      "types": {
        "orders": "list",
        "stop": "int"
      },
      "output": ""
    },
    {
      "line": "past = orders[:stop]",
      "values": {
        "orders": [
          4,
          6,
          8
        ],
        "stop": 2,
        "past": [
          4,
          6
        ]
      },
      "types": {
        "orders": "list",
        "stop": "int",
        "past": "list"
      },
      "output": ""
    },
    {
      "line": "prediction = past[-1]",
      "values": {
        "orders": [
          4,
          6,
          8
        ],
        "stop": 2,
        "past": [
          4,
          6
        ],
        "prediction": 6
      },
      "types": {
        "orders": "list",
        "stop": "int",
        "past": "list",
        "prediction": "int"
      },
      "output": ""
    },
    {
      "line": "print(prediction)",
      "values": {
        "orders": [
          4,
          6,
          8
        ],
        "stop": 2,
        "past": [
          4,
          6
        ],
        "prediction": 6
      },
      "types": {
        "orders": "list",
        "stop": "int",
        "past": "list",
        "prediction": "int"
      },
      "output": "6"
    }
  ],
  [
    {
      "line": "orders = [4, 6, 8, 5]",
      "values": {
        "orders": [
          4,
          6,
          8,
          5
        ]
      },
      "types": {
        "orders": "list"
      },
      "output": ""
    },
    {
      "line": "stop = 2",
      "values": {
        "orders": [
          4,
          6,
          8,
          5
        ],
        "stop": 2
      },
      "types": {
        "orders": "list",
        "stop": "int"
      },
      "output": ""
    },
    {
      "line": "horizon = 2",
      "values": {
        "orders": [
          4,
          6,
          8,
          5
        ],
        "stop": 2,
        "horizon": 2
      },
      "types": {
        "orders": "list",
        "stop": "int",
        "horizon": "int"
      },
      "output": ""
    },
    {
      "line": "target = stop + horizon - 1",
      "values": {
        "orders": [
          4,
          6,
          8,
          5
        ],
        "stop": 2,
        "horizon": 2,
        "target": 3
      },
      "types": {
        "orders": "list",
        "stop": "int",
        "horizon": "int",
        "target": "int"
      },
      "output": ""
    },
    {
      "line": "prediction = orders[:stop][-1]",
      "values": {
        "orders": [
          4,
          6,
          8,
          5
        ],
        "stop": 2,
        "horizon": 2,
        "target": 3,
        "prediction": 6
      },
      "types": {
        "orders": "list",
        "stop": "int",
        "horizon": "int",
        "target": "int",
        "prediction": "int"
      },
      "output": ""
    },
    {
      "line": "miss = abs(orders[target] - prediction)",
      "values": {
        "orders": [
          4,
          6,
          8,
          5
        ],
        "stop": 2,
        "horizon": 2,
        "target": 3,
        "prediction": 6,
        "miss": 1
      },
      "types": {
        "orders": "list",
        "stop": "int",
        "horizon": "int",
        "target": "int",
        "prediction": "int",
        "miss": "int"
      },
      "output": ""
    },
    {
      "line": "print(miss)",
      "values": {
        "orders": [
          4,
          6,
          8,
          5
        ],
        "stop": 2,
        "horizon": 2,
        "target": 3,
        "prediction": 6,
        "miss": 1
      },
      "types": {
        "orders": "list",
        "stop": "int",
        "horizon": "int",
        "target": "int",
        "prediction": "int",
        "miss": "int"
      },
      "output": "1"
    }
  ],
  [
    {
      "line": "orders = [2, 4, 6, 8]",
      "values": {
        "orders": [
          2,
          4,
          6,
          8
        ]
      },
      "types": {
        "orders": "list"
      },
      "output": ""
    },
    {
      "line": "stop = 4",
      "values": {
        "orders": [
          2,
          4,
          6,
          8
        ],
        "stop": 4
      },
      "types": {
        "orders": "list",
        "stop": "int"
      },
      "output": ""
    },
    {
      "line": "width = 2",
      "values": {
        "orders": [
          2,
          4,
          6,
          8
        ],
        "stop": 4,
        "width": 2
      },
      "types": {
        "orders": "list",
        "stop": "int",
        "width": "int"
      },
      "output": ""
    },
    {
      "line": "past = orders[stop - width:stop]",
      "values": {
        "orders": [
          2,
          4,
          6,
          8
        ],
        "stop": 4,
        "width": 2,
        "past": [
          6,
          8
        ]
      },
      "types": {
        "orders": "list",
        "stop": "int",
        "width": "int",
        "past": "list"
      },
      "output": ""
    },
    {
      "line": "prediction = sum(past) / len(past)",
      "values": {
        "orders": [
          2,
          4,
          6,
          8
        ],
        "stop": 4,
        "width": 2,
        "past": [
          6,
          8
        ],
        "prediction": 7.0
      },
      "types": {
        "orders": "list",
        "stop": "int",
        "width": "int",
        "past": "list",
        "prediction": "float"
      },
      "output": ""
    },
    {
      "line": "print(prediction)",
      "values": {
        "orders": [
          2,
          4,
          6,
          8
        ],
        "stop": 4,
        "width": 2,
        "past": [
          6,
          8
        ],
        "prediction": 7.0
      },
      "types": {
        "orders": "list",
        "stop": "int",
        "width": "int",
        "past": "list",
        "prediction": "float"
      },
      "output": "7.0"
    }
  ],
  null,
  null,
  null,
  null,
  [
    {
      "line": "shots = 4",
      "values": {
        "shots": 4
      },
      "types": {
        "shots": "int"
      },
      "output": ""
    },
    {
      "line": "slope = 0.5",
      "values": {
        "shots": 4,
        "slope": 0.5
      },
      "types": {
        "shots": "int",
        "slope": "float"
      },
      "output": ""
    },
    {
      "line": "start = 0",
      "values": {
        "shots": 4,
        "slope": 0.5,
        "start": 0
      },
      "types": {
        "shots": "int",
        "slope": "float",
        "start": "int"
      },
      "output": ""
    },
    {
      "line": "prediction = start + slope * shots",
      "values": {
        "shots": 4,
        "slope": 0.5,
        "start": 0,
        "prediction": 2.0
      },
      "types": {
        "shots": "int",
        "slope": "float",
        "start": "int",
        "prediction": "float"
      },
      "output": ""
    },
    {
      "line": "print(prediction)",
      "values": {
        "shots": 4,
        "slope": 0.5,
        "start": 0,
        "prediction": 2.0
      },
      "types": {
        "shots": "int",
        "slope": "float",
        "start": "int",
        "prediction": "float"
      },
      "output": "2.0"
    }
  ],
  null,
  [
    {
      "line": "from sklearn.linear_model import LinearRegression",
      "values": {
        "LinearRegression": "LinearRegression"
      },
      "types": {
        "LinearRegression": "ABCMeta"
      },
      "output": "",
      "sklearn": "1.8.0"
    },
    {
      "line": "X = [[0], [2], [4], [6]]",
      "values": {
        "LinearRegression": "LinearRegression",
        "X": [
          [
            0
          ],
          [
            2
          ],
          [
            4
          ],
          [
            6
          ]
        ]
      },
      "types": {
        "LinearRegression": "ABCMeta",
        "X": "list"
      },
      "output": "",
      "sklearn": "1.8.0"
    },
    {
      "line": "goals = [0, 1, 2, 3]",
      "values": {
        "LinearRegression": "LinearRegression",
        "X": [
          [
            0
          ],
          [
            2
          ],
          [
            4
          ],
          [
            6
          ]
        ],
        "goals": [
          0,
          1,
          2,
          3
        ]
      },
      "types": {
        "LinearRegression": "ABCMeta",
        "X": "list",
        "goals": "list"
      },
      "output": "",
      "sklearn": "1.8.0"
    },
    {
      "line": "model = LinearRegression()",
      "values": {
        "LinearRegression": "LinearRegression",
        "X": [
          [
            0
          ],
          [
            2
          ],
          [
            4
          ],
          [
            6
          ]
        ],
        "goals": [
          0,
          1,
          2,
          3
        ],
        "model": "unfitted"
      },
      "types": {
        "LinearRegression": "ABCMeta",
        "X": "list",
        "goals": "list",
        "model": "LinearRegression"
      },
      "output": "",
      "sklearn": "1.8.0"
    },
    {
      "line": "model.fit(X, goals)",
      "values": {
        "LinearRegression": "LinearRegression",
        "X": [
          [
            0
          ],
          [
            2
          ],
          [
            4
          ],
          [
            6
          ]
        ],
        "goals": [
          0,
          1,
          2,
          3
        ],
        "model": {
          "coefficient": [
            0.5
          ],
          "intercept": 0.0
        }
      },
      "types": {
        "LinearRegression": "ABCMeta",
        "X": "list",
        "goals": "list",
        "model": "LinearRegression"
      },
      "output": "",
      "sklearn": "1.8.0"
    },
    {
      "line": "slope = model.coef_[0]",
      "values": {
        "LinearRegression": "LinearRegression",
        "X": [
          [
            0
          ],
          [
            2
          ],
          [
            4
          ],
          [
            6
          ]
        ],
        "goals": [
          0,
          1,
          2,
          3
        ],
        "model": {
          "coefficient": [
            0.5
          ],
          "intercept": 0.0
        },
        "slope": 0.5
      },
      "types": {
        "LinearRegression": "ABCMeta",
        "X": "list",
        "goals": "list",
        "model": "LinearRegression",
        "slope": "float64"
      },
      "output": "",
      "sklearn": "1.8.0"
    },
    {
      "line": "start = model.intercept_",
      "values": {
        "LinearRegression": "LinearRegression",
        "X": [
          [
            0
          ],
          [
            2
          ],
          [
            4
          ],
          [
            6
          ]
        ],
        "goals": [
          0,
          1,
          2,
          3
        ],
        "model": {
          "coefficient": [
            0.5
          ],
          "intercept": 0.0
        },
        "slope": 0.5,
        "start": 0.0
      },
      "types": {
        "LinearRegression": "ABCMeta",
        "X": "list",
        "goals": "list",
        "model": "LinearRegression",
        "slope": "float64",
        "start": "float64"
      },
      "output": "",
      "sklearn": "1.8.0"
    },
    {
      "line": "next_games = [[2], [4], [6]]",
      "values": {
        "LinearRegression": "LinearRegression",
        "X": [
          [
            0
          ],
          [
            2
          ],
          [
            4
          ],
          [
            6
          ]
        ],
        "goals": [
          0,
          1,
          2,
          3
        ],
        "model": {
          "coefficient": [
            0.5
          ],
          "intercept": 0.0
        },
        "slope": 0.5,
        "start": 0.0,
        "next_games": [
          [
            2
          ],
          [
            4
          ],
          [
            6
          ]
        ]
      },
      "types": {
        "LinearRegression": "ABCMeta",
        "X": "list",
        "goals": "list",
        "model": "LinearRegression",
        "slope": "float64",
        "start": "float64",
        "next_games": "list"
      },
      "output": "",
      "sklearn": "1.8.0"
    },
    {
      "line": "predictions = model.predict(next_games)",
      "values": {
        "LinearRegression": "LinearRegression",
        "X": [
          [
            0
          ],
          [
            2
          ],
          [
            4
          ],
          [
            6
          ]
        ],
        "goals": [
          0,
          1,
          2,
          3
        ],
        "model": {
          "coefficient": [
            0.5
          ],
          "intercept": 0.0
        },
        "slope": 0.5,
        "start": 0.0,
        "next_games": [
          [
            2
          ],
          [
            4
          ],
          [
            6
          ]
        ],
        "predictions": [
          1.0,
          2.0,
          3.0
        ]
      },
      "types": {
        "LinearRegression": "ABCMeta",
        "X": "list",
        "goals": "list",
        "model": "LinearRegression",
        "slope": "float64",
        "start": "float64",
        "next_games": "list",
        "predictions": "ndarray"
      },
      "output": "",
      "sklearn": "1.8.0"
    },
    {
      "line": "print(predictions)",
      "values": {
        "LinearRegression": "LinearRegression",
        "X": [
          [
            0
          ],
          [
            2
          ],
          [
            4
          ],
          [
            6
          ]
        ],
        "goals": [
          0,
          1,
          2,
          3
        ],
        "model": {
          "coefficient": [
            0.5
          ],
          "intercept": 0.0
        },
        "slope": 0.5,
        "start": 0.0,
        "next_games": [
          [
            2
          ],
          [
            4
          ],
          [
            6
          ]
        ],
        "predictions": [
          1.0,
          2.0,
          3.0
        ]
      },
      "types": {
        "LinearRegression": "ABCMeta",
        "X": "list",
        "goals": "list",
        "model": "LinearRegression",
        "slope": "float64",
        "start": "float64",
        "next_games": "list",
        "predictions": "ndarray"
      },
      "output": "[1. 2. 3.]",
      "sklearn": "1.8.0"
    }
  ],
  [
    {
      "line": "from sklearn.linear_model import LogisticRegression",
      "values": {
        "LogisticRegression": "LogisticRegression"
      },
      "types": {
        "LogisticRegression": "type"
      },
      "output": "",
      "sklearn": "1.8.0"
    },
    {
      "line": "X = [[0], [2], [4], [6]]",
      "values": {
        "LogisticRegression": "LogisticRegression",
        "X": [
          [
            0
          ],
          [
            2
          ],
          [
            4
          ],
          [
            6
          ]
        ]
      },
      "types": {
        "LogisticRegression": "type",
        "X": "list"
      },
      "output": "",
      "sklearn": "1.8.0"
    },
    {
      "line": "wins = [0, 0, 1, 1]",
      "values": {
        "LogisticRegression": "LogisticRegression",
        "X": [
          [
            0
          ],
          [
            2
          ],
          [
            4
          ],
          [
            6
          ]
        ],
        "wins": [
          0,
          0,
          1,
          1
        ]
      },
      "types": {
        "LogisticRegression": "type",
        "X": "list",
        "wins": "list"
      },
      "output": "",
      "sklearn": "1.8.0"
    },
    {
      "line": "model = LogisticRegression()",
      "values": {
        "LogisticRegression": "LogisticRegression",
        "X": [
          [
            0
          ],
          [
            2
          ],
          [
            4
          ],
          [
            6
          ]
        ],
        "wins": [
          0,
          0,
          1,
          1
        ],
        "model": "unfitted"
      },
      "types": {
        "LogisticRegression": "type",
        "X": "list",
        "wins": "list",
        "model": "LogisticRegression"
      },
      "output": "",
      "sklearn": "1.8.0"
    },
    {
      "line": "model.fit(X, wins)",
      "values": {
        "LogisticRegression": "LogisticRegression",
        "X": [
          [
            0
          ],
          [
            2
          ],
          [
            4
          ],
          [
            6
          ]
        ],
        "wins": [
          0,
          0,
          1,
          1
        ],
        "model": {
          "coefficient": [
            [
              0.9230404501515658
            ]
          ],
          "intercept": [
            -2.7692277419410143
          ]
        }
      },
      "types": {
        "LogisticRegression": "type",
        "X": "list",
        "wins": "list",
        "model": "LogisticRegression"
      },
      "output": "",
      "sklearn": "1.8.0"
    },
    {
      "line": "classes = model.classes_",
      "values": {
        "LogisticRegression": "LogisticRegression",
        "X": [
          [
            0
          ],
          [
            2
          ],
          [
            4
          ],
          [
            6
          ]
        ],
        "wins": [
          0,
          0,
          1,
          1
        ],
        "model": {
          "coefficient": [
            [
              0.9230404501515658
            ]
          ],
          "intercept": [
            -2.7692277419410143
          ]
        },
        "classes": [
          0,
          1
        ]
      },
      "types": {
        "LogisticRegression": "type",
        "X": "list",
        "wins": "list",
        "model": "LogisticRegression",
        "classes": "ndarray"
      },
      "output": "",
      "sklearn": "1.8.0"
    },
    {
      "line": "next_games = [[2], [4], [6]]",
      "values": {
        "LogisticRegression": "LogisticRegression",
        "X": [
          [
            0
          ],
          [
            2
          ],
          [
            4
          ],
          [
            6
          ]
        ],
        "wins": [
          0,
          0,
          1,
          1
        ],
        "model": {
          "coefficient": [
            [
              0.9230404501515658
            ]
          ],
          "intercept": [
            -2.7692277419410143
          ]
        },
        "classes": [
          0,
          1
        ],
        "next_games": [
          [
            2
          ],
          [
            4
          ],
          [
            6
          ]
        ]
      },
      "types": {
        "LogisticRegression": "type",
        "X": "list",
        "wins": "list",
        "model": "LogisticRegression",
        "classes": "ndarray",
        "next_games": "list"
      },
      "output": "",
      "sklearn": "1.8.0"
    },
    {
      "line": "chances = model.predict_proba(next_games)",
      "values": {
        "LogisticRegression": "LogisticRegression",
        "X": [
          [
            0
          ],
          [
            2
          ],
          [
            4
          ],
          [
            6
          ]
        ],
        "wins": [
          0,
          0,
          1,
          1
        ],
        "model": {
          "coefficient": [
            [
              0.9230404501515658
            ]
          ],
          "intercept": [
            -2.7692277419410143
          ]
        },
        "classes": [
          0,
          1
        ],
        "next_games": [
          [
            2
          ],
          [
            4
          ],
          [
            6
          ]
        ],
        "chances": [
          [
            0.7156828622442535,
            0.28431713775574646
          ],
          [
            0.28436043701414426,
            0.7156395629858557
          ],
          [
            0.05902169704992233,
            0.9409783029500777
          ]
        ]
      },
      "types": {
        "LogisticRegression": "type",
        "X": "list",
        "wins": "list",
        "model": "LogisticRegression",
        "classes": "ndarray",
        "next_games": "list",
        "chances": "ndarray"
      },
      "output": "",
      "sklearn": "1.8.0"
    },
    {
      "line": "first = chances[0][1]",
      "values": {
        "LogisticRegression": "LogisticRegression",
        "X": [
          [
            0
          ],
          [
            2
          ],
          [
            4
          ],
          [
            6
          ]
        ],
        "wins": [
          0,
          0,
          1,
          1
        ],
        "model": {
          "coefficient": [
            [
              0.9230404501515658
            ]
          ],
          "intercept": [
            -2.7692277419410143
          ]
        },
        "classes": [
          0,
          1
        ],
        "next_games": [
          [
            2
          ],
          [
            4
          ],
          [
            6
          ]
        ],
        "chances": [
          [
            0.7156828622442535,
            0.28431713775574646
          ],
          [
            0.28436043701414426,
            0.7156395629858557
          ],
          [
            0.05902169704992233,
            0.9409783029500777
          ]
        ],
        "first": 0.28431713775574646
      },
      "types": {
        "LogisticRegression": "type",
        "X": "list",
        "wins": "list",
        "model": "LogisticRegression",
        "classes": "ndarray",
        "next_games": "list",
        "chances": "ndarray",
        "first": "float64"
      },
      "output": "",
      "sklearn": "1.8.0"
    },
    {
      "line": "print(round(first, 2))",
      "values": {
        "LogisticRegression": "LogisticRegression",
        "X": [
          [
            0
          ],
          [
            2
          ],
          [
            4
          ],
          [
            6
          ]
        ],
        "wins": [
          0,
          0,
          1,
          1
        ],
        "model": {
          "coefficient": [
            [
              0.9230404501515658
            ]
          ],
          "intercept": [
            -2.7692277419410143
          ]
        },
        "classes": [
          0,
          1
        ],
        "next_games": [
          [
            2
          ],
          [
            4
          ],
          [
            6
          ]
        ],
        "chances": [
          [
            0.7156828622442535,
            0.28431713775574646
          ],
          [
            0.28436043701414426,
            0.7156395629858557
          ],
          [
            0.05902169704992233,
            0.9409783029500777
          ]
        ],
        "first": 0.28431713775574646
      },
      "types": {
        "LogisticRegression": "type",
        "X": "list",
        "wins": "list",
        "model": "LogisticRegression",
        "classes": "ndarray",
        "next_games": "list",
        "chances": "ndarray",
        "first": "float64"
      },
      "output": "0.28",
      "sklearn": "1.8.0"
    }
  ],
  null,
  null,
  null,
  [
    {
      "line": "use = [4, 6, 8, 3]",
      "values": {
        "use": [
          4,
          6,
          8,
          3
        ]
      },
      "types": {
        "use": "list"
      },
      "output": ""
    },
    {
      "line": "stop = 3",
      "values": {
        "use": [
          4,
          6,
          8,
          3
        ],
        "stop": 3
      },
      "types": {
        "use": "list",
        "stop": "int"
      },
      "output": ""
    },
    {
      "line": "past = use[:stop]",
      "values": {
        "use": [
          4,
          6,
          8,
          3
        ],
        "stop": 3,
        "past": [
          4,
          6,
          8
        ]
      },
      "types": {
        "use": "list",
        "stop": "int",
        "past": "list"
      },
      "output": ""
    },
    {
      "line": "lag = past[-1]",
      "values": {
        "use": [
          4,
          6,
          8,
          3
        ],
        "stop": 3,
        "past": [
          4,
          6,
          8
        ],
        "lag": 8
      },
      "types": {
        "use": "list",
        "stop": "int",
        "past": "list",
        "lag": "int"
      },
      "output": ""
    },
    {
      "line": "target = use[stop]",
      "values": {
        "use": [
          4,
          6,
          8,
          3
        ],
        "stop": 3,
        "past": [
          4,
          6,
          8
        ],
        "lag": 8,
        "target": 3
      },
      "types": {
        "use": "list",
        "stop": "int",
        "past": "list",
        "lag": "int",
        "target": "int"
      },
      "output": ""
    },
    {
      "line": "print(target - lag)",
      "values": {
        "use": [
          4,
          6,
          8,
          3
        ],
        "stop": 3,
        "past": [
          4,
          6,
          8
        ],
        "lag": 8,
        "target": 3
      },
      "types": {
        "use": "list",
        "stop": "int",
        "past": "list",
        "lag": "int",
        "target": "int"
      },
      "output": "-5"
    }
  ],
  [
    {
      "line": "past = [2, 4, 6, 8]",
      "values": {
        "past": [
          2,
          4,
          6,
          8
        ]
      },
      "types": {
        "past": "list"
      },
      "output": ""
    },
    {
      "line": "recent = past[-3:]",
      "values": {
        "past": [
          2,
          4,
          6,
          8
        ],
        "recent": [
          4,
          6,
          8
        ]
      },
      "types": {
        "past": "list",
        "recent": "list"
      },
      "output": ""
    },
    {
      "line": "average = sum(recent) / len(recent)",
      "values": {
        "past": [
          2,
          4,
          6,
          8
        ],
        "recent": [
          4,
          6,
          8
        ],
        "average": 6.0
      },
      "types": {
        "past": "list",
        "recent": "list",
        "average": "float"
      },
      "output": ""
    },
    {
      "line": "print(average)",
      "values": {
        "past": [
          2,
          4,
          6,
          8
        ],
        "recent": [
          4,
          6,
          8
        ],
        "average": 6.0
      },
      "types": {
        "past": "list",
        "recent": "list",
        "average": "float"
      },
      "output": "6.0"
    }
  ],
  [
    {
      "line": "stop = 5",
      "values": {
        "stop": 5
      },
      "types": {
        "stop": "int"
      },
      "output": ""
    },
    {
      "line": "weekday = stop % 7",
      "values": {
        "stop": 5,
        "weekday": 5
      },
      "types": {
        "stop": "int",
        "weekday": "int"
      },
      "output": ""
    },
    {
      "line": "weekend = weekday >= 5",
      "values": {
        "stop": 5,
        "weekday": 5,
        "weekend": true
      },
      "types": {
        "stop": "int",
        "weekday": "int",
        "weekend": "bool"
      },
      "output": ""
    },
    {
      "line": "row = [8, 6.0, weekend]",
      "values": {
        "stop": 5,
        "weekday": 5,
        "weekend": true,
        "row": [
          8,
          6.0,
          true
        ]
      },
      "types": {
        "stop": "int",
        "weekday": "int",
        "weekend": "bool",
        "row": "list"
      },
      "output": ""
    },
    {
      "line": "print(row)",
      "values": {
        "stop": 5,
        "weekday": 5,
        "weekend": true,
        "row": [
          8,
          6.0,
          true
        ]
      },
      "types": {
        "stop": "int",
        "weekday": "int",
        "weekend": "bool",
        "row": "list"
      },
      "output": "[8, 6.0, True]"
    }
  ],
  [
    {
      "line": "today = 8",
      "values": {
        "today": 8
      },
      "types": {
        "today": "int"
      },
      "output": ""
    },
    {
      "line": "earlier = 6",
      "values": {
        "today": 8,
        "earlier": 6
      },
      "types": {
        "today": "int",
        "earlier": "int"
      },
      "output": ""
    },
    {
      "line": "gap = abs(today - earlier)",
      "values": {
        "today": 8,
        "earlier": 6,
        "gap": 2
      },
      "types": {
        "today": "int",
        "earlier": "int",
        "gap": "int"
      },
      "output": ""
    },
    {
      "line": "spread = 10 - 2",
      "values": {
        "today": 8,
        "earlier": 6,
        "gap": 2,
        "spread": 8
      },
      "types": {
        "today": "int",
        "earlier": "int",
        "gap": "int",
        "spread": "int"
      },
      "output": ""
    },
    {
      "line": "scaled = gap / spread",
      "values": {
        "today": 8,
        "earlier": 6,
        "gap": 2,
        "spread": 8,
        "scaled": 0.25
      },
      "types": {
        "today": "int",
        "earlier": "int",
        "gap": "int",
        "spread": "int",
        "scaled": "float"
      },
      "output": ""
    },
    {
      "line": "print(scaled)",
      "values": {
        "today": 8,
        "earlier": 6,
        "gap": 2,
        "spread": 8,
        "scaled": 0.25
      },
      "types": {
        "today": "int",
        "earlier": "int",
        "gap": "int",
        "spread": "int",
        "scaled": "float"
      },
      "output": "0.25"
    }
  ],
  null,
  null,
  null,
  null,
  [
    {
      "number": 1,
      "line": "promo = 1",
      "values": {
        "promo": 1
      },
      "types": {
        "promo": "int"
      },
      "scope": "<module>",
      "event": "line",
      "result": null,
      "output": "",
      "source": [
        "promo = 1",
        "if promo <= 0.5:",
        "    prediction = 4",
        "else:",
        "    prediction = 8",
        "print(prediction)"
      ]
    },
    {
      "number": 2,
      "line": "if promo <= 0.5:",
      "values": {
        "promo": 1
      },
      "types": {
        "promo": "int"
      },
      "scope": "<module>",
      "event": "line",
      "result": null,
      "output": ""
    },
    {
      "number": 5,
      "line": "    prediction = 8",
      "values": {
        "promo": 1,
        "prediction": 8
      },
      "types": {
        "promo": "int",
        "prediction": "int"
      },
      "scope": "<module>",
      "event": "line",
      "result": null,
      "output": ""
    },
    {
      "number": 6,
      "line": "print(prediction)",
      "values": {
        "promo": 1,
        "prediction": 8
      },
      "types": {
        "promo": "int",
        "prediction": "int"
      },
      "scope": "<module>",
      "event": "line",
      "result": null,
      "output": "8"
    }
  ],
  [
    {
      "line": "trees = [4, 6, 8]",
      "values": {
        "trees": [
          4,
          6,
          8
        ]
      },
      "types": {
        "trees": "list"
      },
      "output": ""
    },
    {
      "line": "total = sum(trees)",
      "values": {
        "trees": [
          4,
          6,
          8
        ],
        "total": 18
      },
      "types": {
        "trees": "list",
        "total": "int"
      },
      "output": ""
    },
    {
      "line": "count = len(trees)",
      "values": {
        "trees": [
          4,
          6,
          8
        ],
        "total": 18,
        "count": 3
      },
      "types": {
        "trees": "list",
        "total": "int",
        "count": "int"
      },
      "output": ""
    },
    {
      "line": "prediction = total / count",
      "values": {
        "trees": [
          4,
          6,
          8
        ],
        "total": 18,
        "count": 3,
        "prediction": 6.0
      },
      "types": {
        "trees": "list",
        "total": "int",
        "count": "int",
        "prediction": "float"
      },
      "output": ""
    },
    {
      "line": "print(prediction)",
      "values": {
        "trees": [
          4,
          6,
          8
        ],
        "total": 18,
        "count": 3,
        "prediction": 6.0
      },
      "types": {
        "trees": "list",
        "total": "int",
        "count": "int",
        "prediction": "float"
      },
      "output": "6.0"
    }
  ],
  [
    {
      "line": "prediction = 6",
      "values": {
        "prediction": 6
      },
      "types": {
        "prediction": "int"
      },
      "output": ""
    },
    {
      "line": "actual = 10",
      "values": {
        "prediction": 6,
        "actual": 10
      },
      "types": {
        "prediction": "int",
        "actual": "int"
      },
      "output": ""
    },
    {
      "line": "miss = actual - prediction",
      "values": {
        "prediction": 6,
        "actual": 10,
        "miss": 4
      },
      "types": {
        "prediction": "int",
        "actual": "int",
        "miss": "int"
      },
      "output": ""
    },
    {
      "line": "rate = 0.5",
      "values": {
        "prediction": 6,
        "actual": 10,
        "miss": 4,
        "rate": 0.5
      },
      "types": {
        "prediction": "int",
        "actual": "int",
        "miss": "int",
        "rate": "float"
      },
      "output": ""
    },
    {
      "line": "prediction = prediction + rate * miss",
      "values": {
        "prediction": 8.0,
        "actual": 10,
        "miss": 4,
        "rate": 0.5
      },
      "types": {
        "prediction": "float",
        "actual": "int",
        "miss": "int",
        "rate": "float"
      },
      "output": ""
    },
    {
      "line": "print(prediction)",
      "values": {
        "prediction": 8.0,
        "actual": 10,
        "miss": 4,
        "rate": 0.5
      },
      "types": {
        "prediction": "float",
        "actual": "int",
        "miss": "int",
        "rate": "float"
      },
      "output": "8.0"
    }
  ],
  [
    {
      "line": "from sklearn.tree import DecisionTreeRegressor",
      "values": {
        "DecisionTreeRegressor": "DecisionTreeRegressor"
      },
      "types": {
        "DecisionTreeRegressor": "ABCMeta"
      },
      "output": "",
      "sklearn": "1.8.0"
    },
    {
      "line": "X = [[0], [0], [1], [1]]",
      "values": {
        "DecisionTreeRegressor": "DecisionTreeRegressor",
        "X": [
          [
            0
          ],
          [
            0
          ],
          [
            1
          ],
          [
            1
          ]
        ]
      },
      "types": {
        "DecisionTreeRegressor": "ABCMeta",
        "X": "list"
      },
      "output": "",
      "sklearn": "1.8.0"
    },
    {
      "line": "orders = [3, 5, 7, 9]",
      "values": {
        "DecisionTreeRegressor": "DecisionTreeRegressor",
        "X": [
          [
            0
          ],
          [
            0
          ],
          [
            1
          ],
          [
            1
          ]
        ],
        "orders": [
          3,
          5,
          7,
          9
        ]
      },
      "types": {
        "DecisionTreeRegressor": "ABCMeta",
        "X": "list",
        "orders": "list"
      },
      "output": "",
      "sklearn": "1.8.0"
    },
    {
      "line": "tree = DecisionTreeRegressor(max_depth=1, random_state=42)",
      "values": {
        "DecisionTreeRegressor": "DecisionTreeRegressor",
        "X": [
          [
            0
          ],
          [
            0
          ],
          [
            1
          ],
          [
            1
          ]
        ],
        "orders": [
          3,
          5,
          7,
          9
        ],
        "tree": "unfitted"
      },
      "types": {
        "DecisionTreeRegressor": "ABCMeta",
        "X": "list",
        "orders": "list",
        "tree": "DecisionTreeRegressor"
      },
      "output": "",
      "sklearn": "1.8.0"
    },
    {
      "line": "tree.fit(X, orders)",
      "values": {
        "DecisionTreeRegressor": "DecisionTreeRegressor",
        "X": [
          [
            0
          ],
          [
            0
          ],
          [
            1
          ],
          [
            1
          ]
        ],
        "orders": [
          3,
          5,
          7,
          9
        ],
        "tree": {
          "threshold": 0.5,
          "leaves": 2
        }
      },
      "types": {
        "DecisionTreeRegressor": "ABCMeta",
        "X": "list",
        "orders": "list",
        "tree": "DecisionTreeRegressor"
      },
      "output": "",
      "sklearn": "1.8.0"
    },
    {
      "line": "forecast = tree.predict([[1]])",
      "values": {
        "DecisionTreeRegressor": "DecisionTreeRegressor",
        "X": [
          [
            0
          ],
          [
            0
          ],
          [
            1
          ],
          [
            1
          ]
        ],
        "orders": [
          3,
          5,
          7,
          9
        ],
        "tree": {
          "threshold": 0.5,
          "leaves": 2
        },
        "forecast": [
          8.0
        ]
      },
      "types": {
        "DecisionTreeRegressor": "ABCMeta",
        "X": "list",
        "orders": "list",
        "tree": "DecisionTreeRegressor",
        "forecast": "ndarray"
      },
      "output": "",
      "sklearn": "1.8.0"
    },
    {
      "line": "print(forecast)",
      "values": {
        "DecisionTreeRegressor": "DecisionTreeRegressor",
        "X": [
          [
            0
          ],
          [
            0
          ],
          [
            1
          ],
          [
            1
          ]
        ],
        "orders": [
          3,
          5,
          7,
          9
        ],
        "tree": {
          "threshold": 0.5,
          "leaves": 2
        },
        "forecast": [
          8.0
        ]
      },
      "types": {
        "DecisionTreeRegressor": "ABCMeta",
        "X": "list",
        "orders": "list",
        "tree": "DecisionTreeRegressor",
        "forecast": "ndarray"
      },
      "output": "[8.]",
      "sklearn": "1.8.0"
    }
  ],
  null,
  null,
  null,
  null,
  [
    {
      "line": "level = 10",
      "values": {
        "level": 10
      },
      "types": {
        "level": "int"
      },
      "output": ""
    },
    {
      "line": "today = 14",
      "values": {
        "level": 10,
        "today": 14
      },
      "types": {
        "level": "int",
        "today": "int"
      },
      "output": ""
    },
    {
      "line": "alpha = 0.5",
      "values": {
        "level": 10,
        "today": 14,
        "alpha": 0.5
      },
      "types": {
        "level": "int",
        "today": "int",
        "alpha": "float"
      },
      "output": ""
    },
    {
      "line": "gap = today - level",
      "values": {
        "level": 10,
        "today": 14,
        "alpha": 0.5,
        "gap": 4
      },
      "types": {
        "level": "int",
        "today": "int",
        "alpha": "float",
        "gap": "int"
      },
      "output": ""
    },
    {
      "line": "level = level + alpha * gap",
      "values": {
        "level": 12.0,
        "today": 14,
        "alpha": 0.5,
        "gap": 4
      },
      "types": {
        "level": "float",
        "today": "int",
        "alpha": "float",
        "gap": "int"
      },
      "output": ""
    },
    {
      "line": "print(level)",
      "values": {
        "level": 12.0,
        "today": 14,
        "alpha": 0.5,
        "gap": 4
      },
      "types": {
        "level": "float",
        "today": "int",
        "alpha": "float",
        "gap": "int"
      },
      "output": "12.0"
    }
  ],
  [
    {
      "line": "temps = [10, 12, 11]",
      "values": {
        "temps": [
          10,
          12,
          11
        ]
      },
      "types": {
        "temps": "list"
      },
      "output": ""
    },
    {
      "line": "first = temps[1] - temps[0]",
      "values": {
        "temps": [
          10,
          12,
          11
        ],
        "first": 2
      },
      "types": {
        "temps": "list",
        "first": "int"
      },
      "output": ""
    },
    {
      "line": "second = temps[2] - temps[1]",
      "values": {
        "temps": [
          10,
          12,
          11
        ],
        "first": 2,
        "second": -1
      },
      "types": {
        "temps": "list",
        "first": "int",
        "second": "int"
      },
      "output": ""
    },
    {
      "line": "changes = [first, second]",
      "values": {
        "temps": [
          10,
          12,
          11
        ],
        "first": 2,
        "second": -1,
        "changes": [
          2,
          -1
        ]
      },
      "types": {
        "temps": "list",
        "first": "int",
        "second": "int",
        "changes": "list"
      },
      "output": ""
    },
    {
      "line": "print(changes)",
      "values": {
        "temps": [
          10,
          12,
          11
        ],
        "first": 2,
        "second": -1,
        "changes": [
          2,
          -1
        ]
      },
      "types": {
        "temps": "list",
        "first": "int",
        "second": "int",
        "changes": "list"
      },
      "output": "[2, -1]"
    }
  ],
  [
    {
      "line": "values = [2, 4, 2]",
      "values": {
        "values": [
          2,
          4,
          2
        ]
      },
      "types": {
        "values": "list"
      },
      "output": ""
    },
    {
      "line": "earlier = values[:-1]",
      "values": {
        "values": [
          2,
          4,
          2
        ],
        "earlier": [
          2,
          4
        ]
      },
      "types": {
        "values": "list",
        "earlier": "list"
      },
      "output": ""
    },
    {
      "line": "later = values[1:]",
      "values": {
        "values": [
          2,
          4,
          2
        ],
        "earlier": [
          2,
          4
        ],
        "later": [
          4,
          2
        ]
      },
      "types": {
        "values": "list",
        "earlier": "list",
        "later": "list"
      },
      "output": ""
    },
    {
      "line": "pair = [earlier[0], later[0]]",
      "values": {
        "values": [
          2,
          4,
          2
        ],
        "earlier": [
          2,
          4
        ],
        "later": [
          4,
          2
        ],
        "pair": [
          2,
          4
        ]
      },
      "types": {
        "values": "list",
        "earlier": "list",
        "later": "list",
        "pair": "list"
      },
      "output": ""
    },
    {
      "line": "print(pair)",
      "values": {
        "values": [
          2,
          4,
          2
        ],
        "earlier": [
          2,
          4
        ],
        "later": [
          4,
          2
        ],
        "pair": [
          2,
          4
        ]
      },
      "types": {
        "values": "list",
        "earlier": "list",
        "later": "list",
        "pair": "list"
      },
      "output": "[2, 4]"
    }
  ],
  [
    {
      "line": "from statsmodels.tsa.arima.model import ARIMA",
      "values": {
        "ARIMA": "ARIMA"
      },
      "types": {
        "ARIMA": "type"
      },
      "output": "",
      "statsmodels": "0.14.6"
    },
    {
      "line": "temps = [10, 12, 11, 13, 12, 15, 14, 16, 16, 18, 17, 19, 18, 20]",
      "values": {
        "ARIMA": "ARIMA",
        "temps": [
          10,
          12,
          11,
          13,
          12,
          15,
          14,
          16,
          16,
          18,
          17,
          19,
          18,
          20
        ]
      },
      "types": {
        "ARIMA": "type",
        "temps": "list"
      },
      "output": "",
      "statsmodels": "0.14.6"
    },
    {
      "line": "model = ARIMA(temps, order=(1, 1, 0), trend='n')",
      "values": {
        "ARIMA": "ARIMA",
        "temps": [
          10,
          12,
          11,
          13,
          12,
          15,
          14,
          16,
          16,
          18,
          17,
          19,
          18,
          20
        ],
        "model": {
          "order": [
            1,
            1,
            0
          ]
        }
      },
      "types": {
        "ARIMA": "type",
        "temps": "list",
        "model": "ARIMA"
      },
      "output": "",
      "statsmodels": "0.14.6"
    },
    {
      "line": "fitted = model.fit()",
      "values": {
        "ARIMA": "ARIMA",
        "temps": [
          10,
          12,
          11,
          13,
          12,
          15,
          14,
          16,
          16,
          18,
          17,
          19,
          18,
          20
        ],
        "model": {
          "order": [
            1,
            1,
            0
          ]
        },
        "fitted": {
          "coefficient": -0.6658424346897085
        }
      },
      "types": {
        "ARIMA": "type",
        "temps": "list",
        "model": "ARIMA",
        "fitted": "ARIMAResultsWrapper"
      },
      "output": "",
      "statsmodels": "0.14.6"
    },
    {
      "line": "next_day = fitted.forecast(1)",
      "values": {
        "ARIMA": "ARIMA",
        "temps": [
          10,
          12,
          11,
          13,
          12,
          15,
          14,
          16,
          16,
          18,
          17,
          19,
          18,
          20
        ],
        "model": {
          "order": [
            1,
            1,
            0
          ]
        },
        "fitted": {
          "coefficient": -0.6658424346897085
        },
        "next_day": [
          18.668315130620584
        ]
      },
      "types": {
        "ARIMA": "type",
        "temps": "list",
        "model": "ARIMA",
        "fitted": "ARIMAResultsWrapper",
        "next_day": "ndarray"
      },
      "output": "",
      "statsmodels": "0.14.6"
    },
    {
      "line": "prediction = next_day[0]",
      "values": {
        "ARIMA": "ARIMA",
        "temps": [
          10,
          12,
          11,
          13,
          12,
          15,
          14,
          16,
          16,
          18,
          17,
          19,
          18,
          20
        ],
        "model": {
          "order": [
            1,
            1,
            0
          ]
        },
        "fitted": {
          "coefficient": -0.6658424346897085
        },
        "next_day": [
          18.668315130620584
        ],
        "prediction": 18.668315130620584
      },
      "types": {
        "ARIMA": "type",
        "temps": "list",
        "model": "ARIMA",
        "fitted": "ARIMAResultsWrapper",
        "next_day": "ndarray",
        "prediction": "float64"
      },
      "output": "",
      "statsmodels": "0.14.6"
    },
    {
      "line": "print(round(prediction, 2))",
      "values": {
        "ARIMA": "ARIMA",
        "temps": [
          10,
          12,
          11,
          13,
          12,
          15,
          14,
          16,
          16,
          18,
          17,
          19,
          18,
          20
        ],
        "model": {
          "order": [
            1,
            1,
            0
          ]
        },
        "fitted": {
          "coefficient": -0.6658424346897085
        },
        "next_day": [
          18.668315130620584
        ],
        "prediction": 18.668315130620584
      },
      "types": {
        "ARIMA": "type",
        "temps": "list",
        "model": "ARIMA",
        "fitted": "ARIMAResultsWrapper",
        "next_day": "ndarray",
        "prediction": "float64"
      },
      "output": "18.67",
      "statsmodels": "0.14.6"
    }
  ],
  null,
  null,
  null,
  null,
  [
    {
      "line": "energy = [4, 6, 8, 6, 4]",
      "values": {
        "energy": [
          4,
          6,
          8,
          6,
          4
        ]
      },
      "types": {
        "energy": "list"
      },
      "output": ""
    },
    {
      "line": "stop = 3",
      "values": {
        "energy": [
          4,
          6,
          8,
          6,
          4
        ],
        "stop": 3
      },
      "types": {
        "energy": "list",
        "stop": "int"
      },
      "output": ""
    },
    {
      "line": "inputs = energy[stop - 3:stop]",
      "values": {
        "energy": [
          4,
          6,
          8,
          6,
          4
        ],
        "stop": 3,
        "inputs": [
          4,
          6,
          8
        ]
      },
      "types": {
        "energy": "list",
        "stop": "int",
        "inputs": "list"
      },
      "output": ""
    },
    {
      "line": "target = energy[stop]",
      "values": {
        "energy": [
          4,
          6,
          8,
          6,
          4
        ],
        "stop": 3,
        "inputs": [
          4,
          6,
          8
        ],
        "target": 6
      },
      "types": {
        "energy": "list",
        "stop": "int",
        "inputs": "list",
        "target": "int"
      },
      "output": ""
    },
    {
      "line": "print(target)",
      "values": {
        "energy": [
          4,
          6,
          8,
          6,
          4
        ],
        "stop": 3,
        "inputs": [
          4,
          6,
          8
        ],
        "target": 6
      },
      "types": {
        "energy": "list",
        "stop": "int",
        "inputs": "list",
        "target": "int"
      },
      "output": "6"
    }
  ],
  [
    {
      "line": "import torch",
      "values": {
        "torch": "torch"
      },
      "types": {
        "torch": "module"
      },
      "output": "",
      "torch": "2.8.0+cpu"
    },
    {
      "line": "rows = [[4, 6, 8], [6, 8, 6]]",
      "values": {
        "torch": "torch",
        "rows": [
          [
            4,
            6,
            8
          ],
          [
            6,
            8,
            6
          ]
        ]
      },
      "types": {
        "torch": "module",
        "rows": "list"
      },
      "output": "",
      "torch": "2.8.0+cpu"
    },
    {
      "line": "x = torch.tensor(rows)",
      "values": {
        "torch": "torch",
        "rows": [
          [
            4,
            6,
            8
          ],
          [
            6,
            8,
            6
          ]
        ],
        "x": [
          [
            4,
            6,
            8
          ],
          [
            6,
            8,
            6
          ]
        ]
      },
      "types": {
        "torch": "module",
        "rows": "list",
        "x": "Tensor"
      },
      "output": "",
      "torch": "2.8.0+cpu"
    },
    {
      "line": "batch = x.unsqueeze(-1)",
      "values": {
        "torch": "torch",
        "rows": [
          [
            4,
            6,
            8
          ],
          [
            6,
            8,
            6
          ]
        ],
        "x": [
          [
            4,
            6,
            8
          ],
          [
            6,
            8,
            6
          ]
        ],
        "batch": [
          [
            [
              4
            ],
            [
              6
            ],
            [
              8
            ]
          ],
          [
            [
              6
            ],
            [
              8
            ],
            [
              6
            ]
          ]
        ]
      },
      "types": {
        "torch": "module",
        "rows": "list",
        "x": "Tensor",
        "batch": "Tensor"
      },
      "output": "",
      "torch": "2.8.0+cpu"
    },
    {
      "line": "print(batch.shape)",
      "values": {
        "torch": "torch",
        "rows": [
          [
            4,
            6,
            8
          ],
          [
            6,
            8,
            6
          ]
        ],
        "x": [
          [
            4,
            6,
            8
          ],
          [
            6,
            8,
            6
          ]
        ],
        "batch": [
          [
            [
              4
            ],
            [
              6
            ],
            [
              8
            ]
          ],
          [
            [
              6
            ],
            [
              8
            ],
            [
              6
            ]
          ]
        ]
      },
      "types": {
        "torch": "module",
        "rows": "list",
        "x": "Tensor",
        "batch": "Tensor"
      },
      "output": "torch.Size([2, 3, 1])",
      "torch": "2.8.0+cpu"
    }
  ],
  [
    {
      "line": "inputs = [4, 6]",
      "values": {
        "inputs": [
          4,
          6
        ]
      },
      "types": {
        "inputs": "list"
      },
      "output": ""
    },
    {
      "line": "first = inputs[0] * 0.25",
      "values": {
        "inputs": [
          4,
          6
        ],
        "first": 1.0
      },
      "types": {
        "inputs": "list",
        "first": "float"
      },
      "output": ""
    },
    {
      "line": "second = inputs[1] * 0.5",
      "values": {
        "inputs": [
          4,
          6
        ],
        "first": 1.0,
        "second": 3.0
      },
      "types": {
        "inputs": "list",
        "first": "float",
        "second": "float"
      },
      "output": ""
    },
    {
      "line": "bias = 1",
      "values": {
        "inputs": [
          4,
          6
        ],
        "first": 1.0,
        "second": 3.0,
        "bias": 1
      },
      "types": {
        "inputs": "list",
        "first": "float",
        "second": "float",
        "bias": "int"
      },
      "output": ""
    },
    {
      "line": "prediction = first + second + bias",
      "values": {
        "inputs": [
          4,
          6
        ],
        "first": 1.0,
        "second": 3.0,
        "bias": 1,
        "prediction": 5.0
      },
      "types": {
        "inputs": "list",
        "first": "float",
        "second": "float",
        "bias": "int",
        "prediction": "float"
      },
      "output": ""
    },
    {
      "line": "print(prediction)",
      "values": {
        "inputs": [
          4,
          6
        ],
        "first": 1.0,
        "second": 3.0,
        "bias": 1,
        "prediction": 5.0
      },
      "types": {
        "inputs": "list",
        "first": "float",
        "second": "float",
        "bias": "int",
        "prediction": "float"
      },
      "output": "5.0"
    }
  ],
  [
    {
      "line": "import torch",
      "values": {
        "torch": "torch"
      },
      "types": {
        "torch": "module"
      },
      "output": "",
      "torch": "2.8.0+cpu"
    },
    {
      "line": "weight = torch.tensor(1.0, requires_grad=True)",
      "values": {
        "torch": "torch",
        "weight": 1.0
      },
      "types": {
        "torch": "module",
        "weight": "Tensor"
      },
      "output": "",
      "torch": "2.8.0+cpu"
    },
    {
      "line": "opt = torch.optim.SGD([weight], lr=0.1)",
      "values": {
        "torch": "torch",
        "weight": 1.0,
        "opt": {
          "learning_rate": 0.1
        }
      },
      "types": {
        "torch": "module",
        "weight": "Tensor",
        "opt": "SGD"
      },
      "output": "",
      "torch": "2.8.0+cpu"
    },
    {
      "line": "prediction = weight * 2",
      "values": {
        "torch": "torch",
        "weight": 1.0,
        "opt": {
          "learning_rate": 0.1
        },
        "prediction": 2.0
      },
      "types": {
        "torch": "module",
        "weight": "Tensor",
        "opt": "SGD",
        "prediction": "Tensor"
      },
      "output": "",
      "torch": "2.8.0+cpu"
    },
    {
      "line": "loss = (prediction - 4) ** 2",
      "values": {
        "torch": "torch",
        "weight": 1.0,
        "opt": {
          "learning_rate": 0.1
        },
        "prediction": 2.0,
        "loss": 4.0
      },
      "types": {
        "torch": "module",
        "weight": "Tensor",
        "opt": "SGD",
        "prediction": "Tensor",
        "loss": "Tensor"
      },
      "output": "",
      "torch": "2.8.0+cpu"
    },
    {
      "line": "opt.zero_grad()",
      "values": {
        "torch": "torch",
        "weight": 1.0,
        "opt": {
          "learning_rate": 0.1
        },
        "prediction": 2.0,
        "loss": 4.0
      },
      "types": {
        "torch": "module",
        "weight": "Tensor",
        "opt": "SGD",
        "prediction": "Tensor",
        "loss": "Tensor"
      },
      "output": "",
      "torch": "2.8.0+cpu"
    },
    {
      "line": "loss.backward()",
      "values": {
        "torch": "torch",
        "weight": 1.0,
        "weight.grad": -8.0,
        "opt": {
          "learning_rate": 0.1
        },
        "prediction": 2.0,
        "loss": 4.0
      },
      "types": {
        "torch": "module",
        "weight": "Tensor",
        "weight.grad": "Tensor",
        "opt": "SGD",
        "prediction": "Tensor",
        "loss": "Tensor"
      },
      "output": "",
      "torch": "2.8.0+cpu"
    },
    {
      "line": "opt.step()",
      "values": {
        "torch": "torch",
        "weight": 1.7999999523162842,
        "weight.grad": -8.0,
        "opt": {
          "learning_rate": 0.1
        },
        "prediction": 2.0,
        "loss": 4.0
      },
      "types": {
        "torch": "module",
        "weight": "Tensor",
        "weight.grad": "Tensor",
        "opt": "SGD",
        "prediction": "Tensor",
        "loss": "Tensor"
      },
      "output": "",
      "torch": "2.8.0+cpu"
    },
    {
      "line": "print(round(weight.item(), 2))",
      "values": {
        "torch": "torch",
        "weight": 1.7999999523162842,
        "weight.grad": -8.0,
        "opt": {
          "learning_rate": 0.1
        },
        "prediction": 2.0,
        "loss": 4.0
      },
      "types": {
        "torch": "module",
        "weight": "Tensor",
        "weight.grad": "Tensor",
        "opt": "SGD",
        "prediction": "Tensor",
        "loss": "Tensor"
      },
      "output": "1.8",
      "torch": "2.8.0+cpu"
    }
  ],
  [
    {
      "line": "state = 0",
      "values": {
        "state": 0
      },
      "types": {
        "state": "int"
      },
      "output": ""
    },
    {
      "line": "state = 0.5 * state + 4",
      "values": {
        "state": 4.0
      },
      "types": {
        "state": "float"
      },
      "output": ""
    },
    {
      "line": "state = 0.5 * state + 6",
      "values": {
        "state": 8.0
      },
      "types": {
        "state": "float"
      },
      "output": ""
    },
    {
      "line": "state = 0.5 * state + 8",
      "values": {
        "state": 12.0
      },
      "types": {
        "state": "float"
      },
      "output": ""
    },
    {
      "line": "print(state)",
      "values": {
        "state": 12.0
      },
      "types": {
        "state": "float"
      },
      "output": "12.0"
    }
  ],
  null,
  null,
  null,
  null,
  [
    {
      "line": "prices = [8, 2, 4]",
      "values": {
        "prices": [
          8,
          2,
          4
        ]
      },
      "types": {
        "prices": "list"
      },
      "output": ""
    },
    {
      "line": "ordered = sorted(prices)",
      "values": {
        "prices": [
          8,
          2,
          4
        ],
        "ordered": [
          2,
          4,
          8
        ]
      },
      "types": {
        "prices": "list",
        "ordered": "list"
      },
      "output": ""
    },
    {
      "line": "middle = ordered[1]",
      "values": {
        "prices": [
          8,
          2,
          4
        ],
        "ordered": [
          2,
          4,
          8
        ],
        "middle": 4
      },
      "types": {
        "prices": "list",
        "ordered": "list",
        "middle": "int"
      },
      "output": ""
    },
    {
      "line": "spread = ordered[-1] - ordered[0]",
      "values": {
        "prices": [
          8,
          2,
          4
        ],
        "ordered": [
          2,
          4,
          8
        ],
        "middle": 4,
        "spread": 6
      },
      "types": {
        "prices": "list",
        "ordered": "list",
        "middle": "int",
        "spread": "int"
      },
      "output": ""
    },
    {
      "line": "print(middle)",
      "values": {
        "prices": [
          8,
          2,
          4
        ],
        "ordered": [
          2,
          4,
          8
        ],
        "middle": 4,
        "spread": 6
      },
      "types": {
        "prices": "list",
        "ordered": "list",
        "middle": "int",
        "spread": "int"
      },
      "output": "4"
    }
  ],
  [
    {
      "line": "values = [2, 6]",
      "values": {
        "values": [
          2,
          6
        ]
      },
      "types": {
        "values": "list"
      },
      "output": ""
    },
    {
      "line": "mean = sum(values) / len(values)",
      "values": {
        "values": [
          2,
          6
        ],
        "mean": 4.0
      },
      "types": {
        "values": "list",
        "mean": "float"
      },
      "output": ""
    },
    {
      "line": "left = values[0] - mean",
      "values": {
        "values": [
          2,
          6
        ],
        "mean": 4.0,
        "left": -2.0
      },
      "types": {
        "values": "list",
        "mean": "float",
        "left": "float"
      },
      "output": ""
    },
    {
      "line": "right = values[1] - mean",
      "values": {
        "values": [
          2,
          6
        ],
        "mean": 4.0,
        "left": -2.0,
        "right": 2.0
      },
      "types": {
        "values": "list",
        "mean": "float",
        "left": "float",
        "right": "float"
      },
      "output": ""
    },
    {
      "line": "variance = (left ** 2 + right ** 2) / 2",
      "values": {
        "values": [
          2,
          6
        ],
        "mean": 4.0,
        "left": -2.0,
        "right": 2.0,
        "variance": 4.0
      },
      "types": {
        "values": "list",
        "mean": "float",
        "left": "float",
        "right": "float",
        "variance": "float"
      },
      "output": ""
    },
    {
      "line": "deviation = variance ** 0.5",
      "values": {
        "values": [
          2,
          6
        ],
        "mean": 4.0,
        "left": -2.0,
        "right": 2.0,
        "variance": 4.0,
        "deviation": 2.0
      },
      "types": {
        "values": "list",
        "mean": "float",
        "left": "float",
        "right": "float",
        "variance": "float",
        "deviation": "float"
      },
      "output": ""
    },
    {
      "line": "print(deviation)",
      "values": {
        "values": [
          2,
          6
        ],
        "mean": 4.0,
        "left": -2.0,
        "right": 2.0,
        "variance": 4.0,
        "deviation": 2.0
      },
      "types": {
        "values": "list",
        "mean": "float",
        "left": "float",
        "right": "float",
        "variance": "float",
        "deviation": "float"
      },
      "output": "2.0"
    }
  ],
  [
    {
      "line": "prediction = 10",
      "values": {
        "prediction": 10
      },
      "types": {
        "prediction": "int"
      },
      "output": ""
    },
    {
      "line": "actual = 8",
      "values": {
        "prediction": 10,
        "actual": 8
      },
      "types": {
        "prediction": "int",
        "actual": "int"
      },
      "output": ""
    },
    {
      "line": "residual = actual - prediction",
      "values": {
        "prediction": 10,
        "actual": 8,
        "residual": -2
      },
      "types": {
        "prediction": "int",
        "actual": "int",
        "residual": "int"
      },
      "output": ""
    },
    {
      "line": "next_guess = 12",
      "values": {
        "prediction": 10,
        "actual": 8,
        "residual": -2,
        "next_guess": 12
      },
      "types": {
        "prediction": "int",
        "actual": "int",
        "residual": "int",
        "next_guess": "int"
      },
      "output": ""
    },
    {
      "line": "scenario = next_guess + residual",
      "values": {
        "prediction": 10,
        "actual": 8,
        "residual": -2,
        "next_guess": 12,
        "scenario": 10
      },
      "types": {
        "prediction": "int",
        "actual": "int",
        "residual": "int",
        "next_guess": "int",
        "scenario": "int"
      },
      "output": ""
    },
    {
      "line": "print(scenario)",
      "values": {
        "prediction": 10,
        "actual": 8,
        "residual": -2,
        "next_guess": 12,
        "scenario": 10
      },
      "types": {
        "prediction": "int",
        "actual": "int",
        "residual": "int",
        "next_guess": "int",
        "scenario": "int"
      },
      "output": "10"
    }
  ],
  [
    {
      "line": "errors = [-4, -2, 0, 2, 4]",
      "values": {
        "errors": [
          -4,
          -2,
          0,
          2,
          4
        ]
      },
      "types": {
        "errors": "list"
      },
      "output": ""
    },
    {
      "line": "guess = 10",
      "values": {
        "errors": [
          -4,
          -2,
          0,
          2,
          4
        ],
        "guess": 10
      },
      "types": {
        "errors": "list",
        "guess": "int"
      },
      "output": ""
    },
    {
      "line": "low = guess + errors[1]",
      "values": {
        "errors": [
          -4,
          -2,
          0,
          2,
          4
        ],
        "guess": 10,
        "low": 8
      },
      "types": {
        "errors": "list",
        "guess": "int",
        "low": "int"
      },
      "output": ""
    },
    {
      "line": "high = guess + errors[3]",
      "values": {
        "errors": [
          -4,
          -2,
          0,
          2,
          4
        ],
        "guess": 10,
        "low": 8,
        "high": 12
      },
      "types": {
        "errors": "list",
        "guess": "int",
        "low": "int",
        "high": "int"
      },
      "output": ""
    },
    {
      "line": "width = high - low",
      "values": {
        "errors": [
          -4,
          -2,
          0,
          2,
          4
        ],
        "guess": 10,
        "low": 8,
        "high": 12,
        "width": 4
      },
      "types": {
        "errors": "list",
        "guess": "int",
        "low": "int",
        "high": "int",
        "width": "int"
      },
      "output": ""
    },
    {
      "line": "print(width)",
      "values": {
        "errors": [
          -4,
          -2,
          0,
          2,
          4
        ],
        "guess": 10,
        "low": 8,
        "high": 12,
        "width": 4
      },
      "types": {
        "errors": "list",
        "guess": "int",
        "low": "int",
        "high": "int",
        "width": "int"
      },
      "output": "4"
    }
  ],
  [
    {
      "line": "low = 8",
      "values": {
        "low": 8
      },
      "types": {
        "low": "int"
      },
      "output": ""
    },
    {
      "line": "high = 12",
      "values": {
        "low": 8,
        "high": 12
      },
      "types": {
        "low": "int",
        "high": "int"
      },
      "output": ""
    },
    {
      "line": "actual = 12",
      "values": {
        "low": 8,
        "high": 12,
        "actual": 12
      },
      "types": {
        "low": "int",
        "high": "int",
        "actual": "int"
      },
      "output": ""
    },
    {
      "line": "inside = low <= actual <= high",
      "values": {
        "low": 8,
        "high": 12,
        "actual": 12,
        "inside": true
      },
      "types": {
        "low": "int",
        "high": "int",
        "actual": "int",
        "inside": "bool"
      },
      "output": ""
    },
    {
      "line": "hits = 3",
      "values": {
        "low": 8,
        "high": 12,
        "actual": 12,
        "inside": true,
        "hits": 3
      },
      "types": {
        "low": "int",
        "high": "int",
        "actual": "int",
        "inside": "bool",
        "hits": "int"
      },
      "output": ""
    },
    {
      "line": "total = 4",
      "values": {
        "low": 8,
        "high": 12,
        "actual": 12,
        "inside": true,
        "hits": 3,
        "total": 4
      },
      "types": {
        "low": "int",
        "high": "int",
        "actual": "int",
        "inside": "bool",
        "hits": "int",
        "total": "int"
      },
      "output": ""
    },
    {
      "line": "coverage = hits / total",
      "values": {
        "low": 8,
        "high": 12,
        "actual": 12,
        "inside": true,
        "hits": 3,
        "total": 4,
        "coverage": 0.75
      },
      "types": {
        "low": "int",
        "high": "int",
        "actual": "int",
        "inside": "bool",
        "hits": "int",
        "total": "int",
        "coverage": "float"
      },
      "output": ""
    },
    {
      "line": "print(coverage)",
      "values": {
        "low": 8,
        "high": 12,
        "actual": 12,
        "inside": true,
        "hits": 3,
        "total": 4,
        "coverage": 0.75
      },
      "types": {
        "low": "int",
        "high": "int",
        "actual": "int",
        "inside": "bool",
        "hits": "int",
        "total": "int",
        "coverage": "float"
      },
      "output": "0.75"
    }
  ],
  null,
  null,
  null,
  null,
  [
    {
      "line": "orders = [4, 6, 8, 3, 7]",
      "values": {
        "orders": [
          4,
          6,
          8,
          3,
          7
        ]
      },
      "types": {
        "orders": "list"
      },
      "output": ""
    },
    {
      "line": "stop = 3",
      "values": {
        "orders": [
          4,
          6,
          8,
          3,
          7
        ],
        "stop": 3
      },
      "types": {
        "orders": "list",
        "stop": "int"
      },
      "output": ""
    },
    {
      "line": "horizon = 2",
      "values": {
        "orders": [
          4,
          6,
          8,
          3,
          7
        ],
        "stop": 3,
        "horizon": 2
      },
      "types": {
        "orders": "list",
        "stop": "int",
        "horizon": "int"
      },
      "output": ""
    },
    {
      "line": "past = orders[:stop]",
      "values": {
        "orders": [
          4,
          6,
          8,
          3,
          7
        ],
        "stop": 3,
        "horizon": 2,
        "past": [
          4,
          6,
          8
        ]
      },
      "types": {
        "orders": "list",
        "stop": "int",
        "horizon": "int",
        "past": "list"
      },
      "output": ""
    },
    {
      "line": "baseline = past[-1]",
      "values": {
        "orders": [
          4,
          6,
          8,
          3,
          7
        ],
        "stop": 3,
        "horizon": 2,
        "past": [
          4,
          6,
          8
        ],
        "baseline": 8
      },
      "types": {
        "orders": "list",
        "stop": "int",
        "horizon": "int",
        "past": "list",
        "baseline": "int"
      },
      "output": ""
    },
    {
      "line": "target = stop + horizon - 1",
      "values": {
        "orders": [
          4,
          6,
          8,
          3,
          7
        ],
        "stop": 3,
        "horizon": 2,
        "past": [
          4,
          6,
          8
        ],
        "baseline": 8,
        "target": 4
      },
      "types": {
        "orders": "list",
        "stop": "int",
        "horizon": "int",
        "past": "list",
        "baseline": "int",
        "target": "int"
      },
      "output": ""
    },
    {
      "line": "miss = abs(orders[target] - baseline)",
      "values": {
        "orders": [
          4,
          6,
          8,
          3,
          7
        ],
        "stop": 3,
        "horizon": 2,
        "past": [
          4,
          6,
          8
        ],
        "baseline": 8,
        "target": 4,
        "miss": 1
      },
      "types": {
        "orders": "list",
        "stop": "int",
        "horizon": "int",
        "past": "list",
        "baseline": "int",
        "target": "int",
        "miss": "int"
      },
      "output": ""
    },
    {
      "line": "print(miss)",
      "values": {
        "orders": [
          4,
          6,
          8,
          3,
          7
        ],
        "stop": 3,
        "horizon": 2,
        "past": [
          4,
          6,
          8
        ],
        "baseline": 8,
        "target": 4,
        "miss": 1
      },
      "types": {
        "orders": "list",
        "stop": "int",
        "horizon": "int",
        "past": "list",
        "baseline": "int",
        "target": "int",
        "miss": "int"
      },
      "output": "1"
    }
  ]
]
