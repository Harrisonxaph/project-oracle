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
  ]
]
