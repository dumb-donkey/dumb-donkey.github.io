(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __commonJS = (cb, mod2) => function __require() {
    try {
      return mod2 || (0, cb[__getOwnPropNames(cb)[0]])((mod2 = { exports: {} }).exports, mod2), mod2.exports;
    } catch (e) {
      throw mod2 = 0, e;
    }
  };
  var __export = (target, all2) => {
    for (var name in all2)
      __defProp(target, name, { get: all2[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod2, isNodeMode, target) => (target = mod2 != null ? __create(__getProtoOf(mod2)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod2 || !mod2.__esModule ? __defProp(target, "default", { value: mod2, enumerable: true }) : target,
    mod2
  ));

  // node_modules/jsqr/dist/jsQR.js
  var require_jsQR = __commonJS({
    "node_modules/jsqr/dist/jsQR.js"(exports, module) {
      (function webpackUniversalModuleDefinition(root, factory) {
        if (typeof exports === "object" && typeof module === "object")
          module.exports = factory();
        else if (typeof define === "function" && define.amd)
          define([], factory);
        else if (typeof exports === "object")
          exports["jsQR"] = factory();
        else
          root["jsQR"] = factory();
      })(typeof self !== "undefined" ? self : exports, function() {
        return (
          /******/
          (function(modules) {
            var installedModules = {};
            function __webpack_require__(moduleId) {
              if (installedModules[moduleId]) {
                return installedModules[moduleId].exports;
              }
              var module2 = installedModules[moduleId] = {
                /******/
                i: moduleId,
                /******/
                l: false,
                /******/
                exports: {}
                /******/
              };
              modules[moduleId].call(module2.exports, module2, module2.exports, __webpack_require__);
              module2.l = true;
              return module2.exports;
            }
            __webpack_require__.m = modules;
            __webpack_require__.c = installedModules;
            __webpack_require__.d = function(exports2, name, getter) {
              if (!__webpack_require__.o(exports2, name)) {
                Object.defineProperty(exports2, name, {
                  /******/
                  configurable: false,
                  /******/
                  enumerable: true,
                  /******/
                  get: getter
                  /******/
                });
              }
            };
            __webpack_require__.n = function(module2) {
              var getter = module2 && module2.__esModule ? (
                /******/
                function getDefault() {
                  return module2["default"];
                }
              ) : (
                /******/
                function getModuleExports() {
                  return module2;
                }
              );
              __webpack_require__.d(getter, "a", getter);
              return getter;
            };
            __webpack_require__.o = function(object, property) {
              return Object.prototype.hasOwnProperty.call(object, property);
            };
            __webpack_require__.p = "";
            return __webpack_require__(__webpack_require__.s = 3);
          })([
            /* 0 */
            /***/
            (function(module2, exports2, __webpack_require__) {
              "use strict";
              Object.defineProperty(exports2, "__esModule", { value: true });
              var BitMatrix = (
                /** @class */
                (function() {
                  function BitMatrix2(data, width) {
                    this.width = width;
                    this.height = data.length / width;
                    this.data = data;
                  }
                  BitMatrix2.createEmpty = function(width, height) {
                    return new BitMatrix2(new Uint8ClampedArray(width * height), width);
                  };
                  BitMatrix2.prototype.get = function(x, y) {
                    if (x < 0 || x >= this.width || y < 0 || y >= this.height) {
                      return false;
                    }
                    return !!this.data[y * this.width + x];
                  };
                  BitMatrix2.prototype.set = function(x, y, v) {
                    this.data[y * this.width + x] = v ? 1 : 0;
                  };
                  BitMatrix2.prototype.setRegion = function(left, top, width, height, v) {
                    for (var y = top; y < top + height; y++) {
                      for (var x = left; x < left + width; x++) {
                        this.set(x, y, !!v);
                      }
                    }
                  };
                  return BitMatrix2;
                })()
              );
              exports2.BitMatrix = BitMatrix;
            }),
            /* 1 */
            /***/
            (function(module2, exports2, __webpack_require__) {
              "use strict";
              Object.defineProperty(exports2, "__esModule", { value: true });
              var GenericGFPoly_1 = __webpack_require__(2);
              function addOrSubtractGF(a, b) {
                return a ^ b;
              }
              exports2.addOrSubtractGF = addOrSubtractGF;
              var GenericGF = (
                /** @class */
                (function() {
                  function GenericGF2(primitive, size, genBase) {
                    this.primitive = primitive;
                    this.size = size;
                    this.generatorBase = genBase;
                    this.expTable = new Array(this.size);
                    this.logTable = new Array(this.size);
                    var x = 1;
                    for (var i4 = 0; i4 < this.size; i4++) {
                      this.expTable[i4] = x;
                      x = x * 2;
                      if (x >= this.size) {
                        x = (x ^ this.primitive) & this.size - 1;
                      }
                    }
                    for (var i4 = 0; i4 < this.size - 1; i4++) {
                      this.logTable[this.expTable[i4]] = i4;
                    }
                    this.zero = new GenericGFPoly_1.default(this, Uint8ClampedArray.from([0]));
                    this.one = new GenericGFPoly_1.default(this, Uint8ClampedArray.from([1]));
                  }
                  GenericGF2.prototype.multiply = function(a, b) {
                    if (a === 0 || b === 0) {
                      return 0;
                    }
                    return this.expTable[(this.logTable[a] + this.logTable[b]) % (this.size - 1)];
                  };
                  GenericGF2.prototype.inverse = function(a) {
                    if (a === 0) {
                      throw new Error("Can't invert 0");
                    }
                    return this.expTable[this.size - this.logTable[a] - 1];
                  };
                  GenericGF2.prototype.buildMonomial = function(degree, coefficient) {
                    if (degree < 0) {
                      throw new Error("Invalid monomial degree less than 0");
                    }
                    if (coefficient === 0) {
                      return this.zero;
                    }
                    var coefficients = new Uint8ClampedArray(degree + 1);
                    coefficients[0] = coefficient;
                    return new GenericGFPoly_1.default(this, coefficients);
                  };
                  GenericGF2.prototype.log = function(a) {
                    if (a === 0) {
                      throw new Error("Can't take log(0)");
                    }
                    return this.logTable[a];
                  };
                  GenericGF2.prototype.exp = function(a) {
                    return this.expTable[a];
                  };
                  return GenericGF2;
                })()
              );
              exports2.default = GenericGF;
            }),
            /* 2 */
            /***/
            (function(module2, exports2, __webpack_require__) {
              "use strict";
              Object.defineProperty(exports2, "__esModule", { value: true });
              var GenericGF_1 = __webpack_require__(1);
              var GenericGFPoly = (
                /** @class */
                (function() {
                  function GenericGFPoly2(field, coefficients) {
                    if (coefficients.length === 0) {
                      throw new Error("No coefficients.");
                    }
                    this.field = field;
                    var coefficientsLength = coefficients.length;
                    if (coefficientsLength > 1 && coefficients[0] === 0) {
                      var firstNonZero = 1;
                      while (firstNonZero < coefficientsLength && coefficients[firstNonZero] === 0) {
                        firstNonZero++;
                      }
                      if (firstNonZero === coefficientsLength) {
                        this.coefficients = field.zero.coefficients;
                      } else {
                        this.coefficients = new Uint8ClampedArray(coefficientsLength - firstNonZero);
                        for (var i4 = 0; i4 < this.coefficients.length; i4++) {
                          this.coefficients[i4] = coefficients[firstNonZero + i4];
                        }
                      }
                    } else {
                      this.coefficients = coefficients;
                    }
                  }
                  GenericGFPoly2.prototype.degree = function() {
                    return this.coefficients.length - 1;
                  };
                  GenericGFPoly2.prototype.isZero = function() {
                    return this.coefficients[0] === 0;
                  };
                  GenericGFPoly2.prototype.getCoefficient = function(degree) {
                    return this.coefficients[this.coefficients.length - 1 - degree];
                  };
                  GenericGFPoly2.prototype.addOrSubtract = function(other) {
                    var _a;
                    if (this.isZero()) {
                      return other;
                    }
                    if (other.isZero()) {
                      return this;
                    }
                    var smallerCoefficients = this.coefficients;
                    var largerCoefficients = other.coefficients;
                    if (smallerCoefficients.length > largerCoefficients.length) {
                      _a = [largerCoefficients, smallerCoefficients], smallerCoefficients = _a[0], largerCoefficients = _a[1];
                    }
                    var sumDiff = new Uint8ClampedArray(largerCoefficients.length);
                    var lengthDiff = largerCoefficients.length - smallerCoefficients.length;
                    for (var i4 = 0; i4 < lengthDiff; i4++) {
                      sumDiff[i4] = largerCoefficients[i4];
                    }
                    for (var i4 = lengthDiff; i4 < largerCoefficients.length; i4++) {
                      sumDiff[i4] = GenericGF_1.addOrSubtractGF(smallerCoefficients[i4 - lengthDiff], largerCoefficients[i4]);
                    }
                    return new GenericGFPoly2(this.field, sumDiff);
                  };
                  GenericGFPoly2.prototype.multiply = function(scalar) {
                    if (scalar === 0) {
                      return this.field.zero;
                    }
                    if (scalar === 1) {
                      return this;
                    }
                    var size = this.coefficients.length;
                    var product = new Uint8ClampedArray(size);
                    for (var i4 = 0; i4 < size; i4++) {
                      product[i4] = this.field.multiply(this.coefficients[i4], scalar);
                    }
                    return new GenericGFPoly2(this.field, product);
                  };
                  GenericGFPoly2.prototype.multiplyPoly = function(other) {
                    if (this.isZero() || other.isZero()) {
                      return this.field.zero;
                    }
                    var aCoefficients = this.coefficients;
                    var aLength = aCoefficients.length;
                    var bCoefficients = other.coefficients;
                    var bLength = bCoefficients.length;
                    var product = new Uint8ClampedArray(aLength + bLength - 1);
                    for (var i4 = 0; i4 < aLength; i4++) {
                      var aCoeff = aCoefficients[i4];
                      for (var j = 0; j < bLength; j++) {
                        product[i4 + j] = GenericGF_1.addOrSubtractGF(product[i4 + j], this.field.multiply(aCoeff, bCoefficients[j]));
                      }
                    }
                    return new GenericGFPoly2(this.field, product);
                  };
                  GenericGFPoly2.prototype.multiplyByMonomial = function(degree, coefficient) {
                    if (degree < 0) {
                      throw new Error("Invalid degree less than 0");
                    }
                    if (coefficient === 0) {
                      return this.field.zero;
                    }
                    var size = this.coefficients.length;
                    var product = new Uint8ClampedArray(size + degree);
                    for (var i4 = 0; i4 < size; i4++) {
                      product[i4] = this.field.multiply(this.coefficients[i4], coefficient);
                    }
                    return new GenericGFPoly2(this.field, product);
                  };
                  GenericGFPoly2.prototype.evaluateAt = function(a) {
                    var result = 0;
                    if (a === 0) {
                      return this.getCoefficient(0);
                    }
                    var size = this.coefficients.length;
                    if (a === 1) {
                      this.coefficients.forEach(function(coefficient) {
                        result = GenericGF_1.addOrSubtractGF(result, coefficient);
                      });
                      return result;
                    }
                    result = this.coefficients[0];
                    for (var i4 = 1; i4 < size; i4++) {
                      result = GenericGF_1.addOrSubtractGF(this.field.multiply(a, result), this.coefficients[i4]);
                    }
                    return result;
                  };
                  return GenericGFPoly2;
                })()
              );
              exports2.default = GenericGFPoly;
            }),
            /* 3 */
            /***/
            (function(module2, exports2, __webpack_require__) {
              "use strict";
              Object.defineProperty(exports2, "__esModule", { value: true });
              var binarizer_1 = __webpack_require__(4);
              var decoder_1 = __webpack_require__(5);
              var extractor_1 = __webpack_require__(11);
              var locator_1 = __webpack_require__(12);
              function scan(matrix) {
                var locations = locator_1.locate(matrix);
                if (!locations) {
                  return null;
                }
                for (var _i = 0, locations_1 = locations; _i < locations_1.length; _i++) {
                  var location_1 = locations_1[_i];
                  var extracted = extractor_1.extract(matrix, location_1);
                  var decoded = decoder_1.decode(extracted.matrix);
                  if (decoded) {
                    return {
                      binaryData: decoded.bytes,
                      data: decoded.text,
                      chunks: decoded.chunks,
                      version: decoded.version,
                      location: {
                        topRightCorner: extracted.mappingFunction(location_1.dimension, 0),
                        topLeftCorner: extracted.mappingFunction(0, 0),
                        bottomRightCorner: extracted.mappingFunction(location_1.dimension, location_1.dimension),
                        bottomLeftCorner: extracted.mappingFunction(0, location_1.dimension),
                        topRightFinderPattern: location_1.topRight,
                        topLeftFinderPattern: location_1.topLeft,
                        bottomLeftFinderPattern: location_1.bottomLeft,
                        bottomRightAlignmentPattern: location_1.alignmentPattern
                      }
                    };
                  }
                }
                return null;
              }
              var defaultOptions = {
                inversionAttempts: "attemptBoth"
              };
              function jsQR2(data, width, height, providedOptions) {
                if (providedOptions === void 0) {
                  providedOptions = {};
                }
                var options = defaultOptions;
                Object.keys(options || {}).forEach(function(opt) {
                  options[opt] = providedOptions[opt] || options[opt];
                });
                var shouldInvert = options.inversionAttempts === "attemptBoth" || options.inversionAttempts === "invertFirst";
                var tryInvertedFirst = options.inversionAttempts === "onlyInvert" || options.inversionAttempts === "invertFirst";
                var _a = binarizer_1.binarize(data, width, height, shouldInvert), binarized = _a.binarized, inverted = _a.inverted;
                var result = scan(tryInvertedFirst ? inverted : binarized);
                if (!result && (options.inversionAttempts === "attemptBoth" || options.inversionAttempts === "invertFirst")) {
                  result = scan(tryInvertedFirst ? binarized : inverted);
                }
                return result;
              }
              jsQR2.default = jsQR2;
              exports2.default = jsQR2;
            }),
            /* 4 */
            /***/
            (function(module2, exports2, __webpack_require__) {
              "use strict";
              Object.defineProperty(exports2, "__esModule", { value: true });
              var BitMatrix_1 = __webpack_require__(0);
              var REGION_SIZE = 8;
              var MIN_DYNAMIC_RANGE = 24;
              function numBetween(value, min, max) {
                return value < min ? min : value > max ? max : value;
              }
              var Matrix = (
                /** @class */
                (function() {
                  function Matrix2(width, height) {
                    this.width = width;
                    this.data = new Uint8ClampedArray(width * height);
                  }
                  Matrix2.prototype.get = function(x, y) {
                    return this.data[y * this.width + x];
                  };
                  Matrix2.prototype.set = function(x, y, value) {
                    this.data[y * this.width + x] = value;
                  };
                  return Matrix2;
                })()
              );
              function binarize(data, width, height, returnInverted) {
                if (data.length !== width * height * 4) {
                  throw new Error("Malformed data passed to binarizer.");
                }
                var greyscalePixels = new Matrix(width, height);
                for (var x = 0; x < width; x++) {
                  for (var y = 0; y < height; y++) {
                    var r = data[(y * width + x) * 4 + 0];
                    var g = data[(y * width + x) * 4 + 1];
                    var b = data[(y * width + x) * 4 + 2];
                    greyscalePixels.set(x, y, 0.2126 * r + 0.7152 * g + 0.0722 * b);
                  }
                }
                var horizontalRegionCount = Math.ceil(width / REGION_SIZE);
                var verticalRegionCount = Math.ceil(height / REGION_SIZE);
                var blackPoints = new Matrix(horizontalRegionCount, verticalRegionCount);
                for (var verticalRegion = 0; verticalRegion < verticalRegionCount; verticalRegion++) {
                  for (var hortizontalRegion = 0; hortizontalRegion < horizontalRegionCount; hortizontalRegion++) {
                    var sum = 0;
                    var min = Infinity;
                    var max = 0;
                    for (var y = 0; y < REGION_SIZE; y++) {
                      for (var x = 0; x < REGION_SIZE; x++) {
                        var pixelLumosity = greyscalePixels.get(hortizontalRegion * REGION_SIZE + x, verticalRegion * REGION_SIZE + y);
                        sum += pixelLumosity;
                        min = Math.min(min, pixelLumosity);
                        max = Math.max(max, pixelLumosity);
                      }
                    }
                    var average = sum / Math.pow(REGION_SIZE, 2);
                    if (max - min <= MIN_DYNAMIC_RANGE) {
                      average = min / 2;
                      if (verticalRegion > 0 && hortizontalRegion > 0) {
                        var averageNeighborBlackPoint = (blackPoints.get(hortizontalRegion, verticalRegion - 1) + 2 * blackPoints.get(hortizontalRegion - 1, verticalRegion) + blackPoints.get(hortizontalRegion - 1, verticalRegion - 1)) / 4;
                        if (min < averageNeighborBlackPoint) {
                          average = averageNeighborBlackPoint;
                        }
                      }
                    }
                    blackPoints.set(hortizontalRegion, verticalRegion, average);
                  }
                }
                var binarized = BitMatrix_1.BitMatrix.createEmpty(width, height);
                var inverted = null;
                if (returnInverted) {
                  inverted = BitMatrix_1.BitMatrix.createEmpty(width, height);
                }
                for (var verticalRegion = 0; verticalRegion < verticalRegionCount; verticalRegion++) {
                  for (var hortizontalRegion = 0; hortizontalRegion < horizontalRegionCount; hortizontalRegion++) {
                    var left = numBetween(hortizontalRegion, 2, horizontalRegionCount - 3);
                    var top_1 = numBetween(verticalRegion, 2, verticalRegionCount - 3);
                    var sum = 0;
                    for (var xRegion = -2; xRegion <= 2; xRegion++) {
                      for (var yRegion = -2; yRegion <= 2; yRegion++) {
                        sum += blackPoints.get(left + xRegion, top_1 + yRegion);
                      }
                    }
                    var threshold = sum / 25;
                    for (var xRegion = 0; xRegion < REGION_SIZE; xRegion++) {
                      for (var yRegion = 0; yRegion < REGION_SIZE; yRegion++) {
                        var x = hortizontalRegion * REGION_SIZE + xRegion;
                        var y = verticalRegion * REGION_SIZE + yRegion;
                        var lum = greyscalePixels.get(x, y);
                        binarized.set(x, y, lum <= threshold);
                        if (returnInverted) {
                          inverted.set(x, y, !(lum <= threshold));
                        }
                      }
                    }
                  }
                }
                if (returnInverted) {
                  return { binarized, inverted };
                }
                return { binarized };
              }
              exports2.binarize = binarize;
            }),
            /* 5 */
            /***/
            (function(module2, exports2, __webpack_require__) {
              "use strict";
              Object.defineProperty(exports2, "__esModule", { value: true });
              var BitMatrix_1 = __webpack_require__(0);
              var decodeData_1 = __webpack_require__(6);
              var reedsolomon_1 = __webpack_require__(9);
              var version_1 = __webpack_require__(10);
              function numBitsDiffering(x, y) {
                var z = x ^ y;
                var bitCount = 0;
                while (z) {
                  bitCount++;
                  z &= z - 1;
                }
                return bitCount;
              }
              function pushBit(bit, byte) {
                return byte << 1 | bit;
              }
              var FORMAT_INFO_TABLE = [
                { bits: 21522, formatInfo: { errorCorrectionLevel: 1, dataMask: 0 } },
                { bits: 20773, formatInfo: { errorCorrectionLevel: 1, dataMask: 1 } },
                { bits: 24188, formatInfo: { errorCorrectionLevel: 1, dataMask: 2 } },
                { bits: 23371, formatInfo: { errorCorrectionLevel: 1, dataMask: 3 } },
                { bits: 17913, formatInfo: { errorCorrectionLevel: 1, dataMask: 4 } },
                { bits: 16590, formatInfo: { errorCorrectionLevel: 1, dataMask: 5 } },
                { bits: 20375, formatInfo: { errorCorrectionLevel: 1, dataMask: 6 } },
                { bits: 19104, formatInfo: { errorCorrectionLevel: 1, dataMask: 7 } },
                { bits: 30660, formatInfo: { errorCorrectionLevel: 0, dataMask: 0 } },
                { bits: 29427, formatInfo: { errorCorrectionLevel: 0, dataMask: 1 } },
                { bits: 32170, formatInfo: { errorCorrectionLevel: 0, dataMask: 2 } },
                { bits: 30877, formatInfo: { errorCorrectionLevel: 0, dataMask: 3 } },
                { bits: 26159, formatInfo: { errorCorrectionLevel: 0, dataMask: 4 } },
                { bits: 25368, formatInfo: { errorCorrectionLevel: 0, dataMask: 5 } },
                { bits: 27713, formatInfo: { errorCorrectionLevel: 0, dataMask: 6 } },
                { bits: 26998, formatInfo: { errorCorrectionLevel: 0, dataMask: 7 } },
                { bits: 5769, formatInfo: { errorCorrectionLevel: 3, dataMask: 0 } },
                { bits: 5054, formatInfo: { errorCorrectionLevel: 3, dataMask: 1 } },
                { bits: 7399, formatInfo: { errorCorrectionLevel: 3, dataMask: 2 } },
                { bits: 6608, formatInfo: { errorCorrectionLevel: 3, dataMask: 3 } },
                { bits: 1890, formatInfo: { errorCorrectionLevel: 3, dataMask: 4 } },
                { bits: 597, formatInfo: { errorCorrectionLevel: 3, dataMask: 5 } },
                { bits: 3340, formatInfo: { errorCorrectionLevel: 3, dataMask: 6 } },
                { bits: 2107, formatInfo: { errorCorrectionLevel: 3, dataMask: 7 } },
                { bits: 13663, formatInfo: { errorCorrectionLevel: 2, dataMask: 0 } },
                { bits: 12392, formatInfo: { errorCorrectionLevel: 2, dataMask: 1 } },
                { bits: 16177, formatInfo: { errorCorrectionLevel: 2, dataMask: 2 } },
                { bits: 14854, formatInfo: { errorCorrectionLevel: 2, dataMask: 3 } },
                { bits: 9396, formatInfo: { errorCorrectionLevel: 2, dataMask: 4 } },
                { bits: 8579, formatInfo: { errorCorrectionLevel: 2, dataMask: 5 } },
                { bits: 11994, formatInfo: { errorCorrectionLevel: 2, dataMask: 6 } },
                { bits: 11245, formatInfo: { errorCorrectionLevel: 2, dataMask: 7 } }
              ];
              var DATA_MASKS = [
                function(p) {
                  return (p.y + p.x) % 2 === 0;
                },
                function(p) {
                  return p.y % 2 === 0;
                },
                function(p) {
                  return p.x % 3 === 0;
                },
                function(p) {
                  return (p.y + p.x) % 3 === 0;
                },
                function(p) {
                  return (Math.floor(p.y / 2) + Math.floor(p.x / 3)) % 2 === 0;
                },
                function(p) {
                  return p.x * p.y % 2 + p.x * p.y % 3 === 0;
                },
                function(p) {
                  return (p.y * p.x % 2 + p.y * p.x % 3) % 2 === 0;
                },
                function(p) {
                  return ((p.y + p.x) % 2 + p.y * p.x % 3) % 2 === 0;
                }
              ];
              function buildFunctionPatternMask(version) {
                var dimension = 17 + 4 * version.versionNumber;
                var matrix = BitMatrix_1.BitMatrix.createEmpty(dimension, dimension);
                matrix.setRegion(0, 0, 9, 9, true);
                matrix.setRegion(dimension - 8, 0, 8, 9, true);
                matrix.setRegion(0, dimension - 8, 9, 8, true);
                for (var _i = 0, _a = version.alignmentPatternCenters; _i < _a.length; _i++) {
                  var x = _a[_i];
                  for (var _b = 0, _c = version.alignmentPatternCenters; _b < _c.length; _b++) {
                    var y = _c[_b];
                    if (!(x === 6 && y === 6 || x === 6 && y === dimension - 7 || x === dimension - 7 && y === 6)) {
                      matrix.setRegion(x - 2, y - 2, 5, 5, true);
                    }
                  }
                }
                matrix.setRegion(6, 9, 1, dimension - 17, true);
                matrix.setRegion(9, 6, dimension - 17, 1, true);
                if (version.versionNumber > 6) {
                  matrix.setRegion(dimension - 11, 0, 3, 6, true);
                  matrix.setRegion(0, dimension - 11, 6, 3, true);
                }
                return matrix;
              }
              function readCodewords(matrix, version, formatInfo) {
                var dataMask = DATA_MASKS[formatInfo.dataMask];
                var dimension = matrix.height;
                var functionPatternMask = buildFunctionPatternMask(version);
                var codewords = [];
                var currentByte = 0;
                var bitsRead = 0;
                var readingUp = true;
                for (var columnIndex = dimension - 1; columnIndex > 0; columnIndex -= 2) {
                  if (columnIndex === 6) {
                    columnIndex--;
                  }
                  for (var i4 = 0; i4 < dimension; i4++) {
                    var y = readingUp ? dimension - 1 - i4 : i4;
                    for (var columnOffset = 0; columnOffset < 2; columnOffset++) {
                      var x = columnIndex - columnOffset;
                      if (!functionPatternMask.get(x, y)) {
                        bitsRead++;
                        var bit = matrix.get(x, y);
                        if (dataMask({ y, x })) {
                          bit = !bit;
                        }
                        currentByte = pushBit(bit, currentByte);
                        if (bitsRead === 8) {
                          codewords.push(currentByte);
                          bitsRead = 0;
                          currentByte = 0;
                        }
                      }
                    }
                  }
                  readingUp = !readingUp;
                }
                return codewords;
              }
              function readVersion(matrix) {
                var dimension = matrix.height;
                var provisionalVersion = Math.floor((dimension - 17) / 4);
                if (provisionalVersion <= 6) {
                  return version_1.VERSIONS[provisionalVersion - 1];
                }
                var topRightVersionBits = 0;
                for (var y = 5; y >= 0; y--) {
                  for (var x = dimension - 9; x >= dimension - 11; x--) {
                    topRightVersionBits = pushBit(matrix.get(x, y), topRightVersionBits);
                  }
                }
                var bottomLeftVersionBits = 0;
                for (var x = 5; x >= 0; x--) {
                  for (var y = dimension - 9; y >= dimension - 11; y--) {
                    bottomLeftVersionBits = pushBit(matrix.get(x, y), bottomLeftVersionBits);
                  }
                }
                var bestDifference = Infinity;
                var bestVersion;
                for (var _i = 0, VERSIONS_1 = version_1.VERSIONS; _i < VERSIONS_1.length; _i++) {
                  var version = VERSIONS_1[_i];
                  if (version.infoBits === topRightVersionBits || version.infoBits === bottomLeftVersionBits) {
                    return version;
                  }
                  var difference = numBitsDiffering(topRightVersionBits, version.infoBits);
                  if (difference < bestDifference) {
                    bestVersion = version;
                    bestDifference = difference;
                  }
                  difference = numBitsDiffering(bottomLeftVersionBits, version.infoBits);
                  if (difference < bestDifference) {
                    bestVersion = version;
                    bestDifference = difference;
                  }
                }
                if (bestDifference <= 3) {
                  return bestVersion;
                }
              }
              function readFormatInformation(matrix) {
                var topLeftFormatInfoBits = 0;
                for (var x = 0; x <= 8; x++) {
                  if (x !== 6) {
                    topLeftFormatInfoBits = pushBit(matrix.get(x, 8), topLeftFormatInfoBits);
                  }
                }
                for (var y = 7; y >= 0; y--) {
                  if (y !== 6) {
                    topLeftFormatInfoBits = pushBit(matrix.get(8, y), topLeftFormatInfoBits);
                  }
                }
                var dimension = matrix.height;
                var topRightBottomRightFormatInfoBits = 0;
                for (var y = dimension - 1; y >= dimension - 7; y--) {
                  topRightBottomRightFormatInfoBits = pushBit(matrix.get(8, y), topRightBottomRightFormatInfoBits);
                }
                for (var x = dimension - 8; x < dimension; x++) {
                  topRightBottomRightFormatInfoBits = pushBit(matrix.get(x, 8), topRightBottomRightFormatInfoBits);
                }
                var bestDifference = Infinity;
                var bestFormatInfo = null;
                for (var _i = 0, FORMAT_INFO_TABLE_1 = FORMAT_INFO_TABLE; _i < FORMAT_INFO_TABLE_1.length; _i++) {
                  var _a = FORMAT_INFO_TABLE_1[_i], bits = _a.bits, formatInfo = _a.formatInfo;
                  if (bits === topLeftFormatInfoBits || bits === topRightBottomRightFormatInfoBits) {
                    return formatInfo;
                  }
                  var difference = numBitsDiffering(topLeftFormatInfoBits, bits);
                  if (difference < bestDifference) {
                    bestFormatInfo = formatInfo;
                    bestDifference = difference;
                  }
                  if (topLeftFormatInfoBits !== topRightBottomRightFormatInfoBits) {
                    difference = numBitsDiffering(topRightBottomRightFormatInfoBits, bits);
                    if (difference < bestDifference) {
                      bestFormatInfo = formatInfo;
                      bestDifference = difference;
                    }
                  }
                }
                if (bestDifference <= 3) {
                  return bestFormatInfo;
                }
                return null;
              }
              function getDataBlocks(codewords, version, ecLevel) {
                var ecInfo = version.errorCorrectionLevels[ecLevel];
                var dataBlocks = [];
                var totalCodewords = 0;
                ecInfo.ecBlocks.forEach(function(block) {
                  for (var i5 = 0; i5 < block.numBlocks; i5++) {
                    dataBlocks.push({ numDataCodewords: block.dataCodewordsPerBlock, codewords: [] });
                    totalCodewords += block.dataCodewordsPerBlock + ecInfo.ecCodewordsPerBlock;
                  }
                });
                if (codewords.length < totalCodewords) {
                  return null;
                }
                codewords = codewords.slice(0, totalCodewords);
                var shortBlockSize = ecInfo.ecBlocks[0].dataCodewordsPerBlock;
                for (var i4 = 0; i4 < shortBlockSize; i4++) {
                  for (var _i = 0, dataBlocks_1 = dataBlocks; _i < dataBlocks_1.length; _i++) {
                    var dataBlock = dataBlocks_1[_i];
                    dataBlock.codewords.push(codewords.shift());
                  }
                }
                if (ecInfo.ecBlocks.length > 1) {
                  var smallBlockCount = ecInfo.ecBlocks[0].numBlocks;
                  var largeBlockCount = ecInfo.ecBlocks[1].numBlocks;
                  for (var i4 = 0; i4 < largeBlockCount; i4++) {
                    dataBlocks[smallBlockCount + i4].codewords.push(codewords.shift());
                  }
                }
                while (codewords.length > 0) {
                  for (var _a = 0, dataBlocks_2 = dataBlocks; _a < dataBlocks_2.length; _a++) {
                    var dataBlock = dataBlocks_2[_a];
                    dataBlock.codewords.push(codewords.shift());
                  }
                }
                return dataBlocks;
              }
              function decodeMatrix(matrix) {
                var version = readVersion(matrix);
                if (!version) {
                  return null;
                }
                var formatInfo = readFormatInformation(matrix);
                if (!formatInfo) {
                  return null;
                }
                var codewords = readCodewords(matrix, version, formatInfo);
                var dataBlocks = getDataBlocks(codewords, version, formatInfo.errorCorrectionLevel);
                if (!dataBlocks) {
                  return null;
                }
                var totalBytes = dataBlocks.reduce(function(a, b) {
                  return a + b.numDataCodewords;
                }, 0);
                var resultBytes = new Uint8ClampedArray(totalBytes);
                var resultIndex = 0;
                for (var _i = 0, dataBlocks_3 = dataBlocks; _i < dataBlocks_3.length; _i++) {
                  var dataBlock = dataBlocks_3[_i];
                  var correctedBytes = reedsolomon_1.decode(dataBlock.codewords, dataBlock.codewords.length - dataBlock.numDataCodewords);
                  if (!correctedBytes) {
                    return null;
                  }
                  for (var i4 = 0; i4 < dataBlock.numDataCodewords; i4++) {
                    resultBytes[resultIndex++] = correctedBytes[i4];
                  }
                }
                try {
                  return decodeData_1.decode(resultBytes, version.versionNumber);
                } catch (_a) {
                  return null;
                }
              }
              function decode4(matrix) {
                if (matrix == null) {
                  return null;
                }
                var result = decodeMatrix(matrix);
                if (result) {
                  return result;
                }
                for (var x = 0; x < matrix.width; x++) {
                  for (var y = x + 1; y < matrix.height; y++) {
                    if (matrix.get(x, y) !== matrix.get(y, x)) {
                      matrix.set(x, y, !matrix.get(x, y));
                      matrix.set(y, x, !matrix.get(y, x));
                    }
                  }
                }
                return decodeMatrix(matrix);
              }
              exports2.decode = decode4;
            }),
            /* 6 */
            /***/
            (function(module2, exports2, __webpack_require__) {
              "use strict";
              Object.defineProperty(exports2, "__esModule", { value: true });
              var BitStream_1 = __webpack_require__(7);
              var shiftJISTable_1 = __webpack_require__(8);
              var Mode;
              (function(Mode2) {
                Mode2["Numeric"] = "numeric";
                Mode2["Alphanumeric"] = "alphanumeric";
                Mode2["Byte"] = "byte";
                Mode2["Kanji"] = "kanji";
                Mode2["ECI"] = "eci";
              })(Mode = exports2.Mode || (exports2.Mode = {}));
              var ModeByte;
              (function(ModeByte2) {
                ModeByte2[ModeByte2["Terminator"] = 0] = "Terminator";
                ModeByte2[ModeByte2["Numeric"] = 1] = "Numeric";
                ModeByte2[ModeByte2["Alphanumeric"] = 2] = "Alphanumeric";
                ModeByte2[ModeByte2["Byte"] = 4] = "Byte";
                ModeByte2[ModeByte2["Kanji"] = 8] = "Kanji";
                ModeByte2[ModeByte2["ECI"] = 7] = "ECI";
              })(ModeByte || (ModeByte = {}));
              function decodeNumeric(stream2, size) {
                var bytes = [];
                var text = "";
                var characterCountSize = [10, 12, 14][size];
                var length = stream2.readBits(characterCountSize);
                while (length >= 3) {
                  var num2 = stream2.readBits(10);
                  if (num2 >= 1e3) {
                    throw new Error("Invalid numeric value above 999");
                  }
                  var a = Math.floor(num2 / 100);
                  var b = Math.floor(num2 / 10) % 10;
                  var c = num2 % 10;
                  bytes.push(48 + a, 48 + b, 48 + c);
                  text += a.toString() + b.toString() + c.toString();
                  length -= 3;
                }
                if (length === 2) {
                  var num2 = stream2.readBits(7);
                  if (num2 >= 100) {
                    throw new Error("Invalid numeric value above 99");
                  }
                  var a = Math.floor(num2 / 10);
                  var b = num2 % 10;
                  bytes.push(48 + a, 48 + b);
                  text += a.toString() + b.toString();
                } else if (length === 1) {
                  var num2 = stream2.readBits(4);
                  if (num2 >= 10) {
                    throw new Error("Invalid numeric value above 9");
                  }
                  bytes.push(48 + num2);
                  text += num2.toString();
                }
                return { bytes, text };
              }
              var AlphanumericCharacterCodes = [
                "0",
                "1",
                "2",
                "3",
                "4",
                "5",
                "6",
                "7",
                "8",
                "9",
                "A",
                "B",
                "C",
                "D",
                "E",
                "F",
                "G",
                "H",
                "I",
                "J",
                "K",
                "L",
                "M",
                "N",
                "O",
                "P",
                "Q",
                "R",
                "S",
                "T",
                "U",
                "V",
                "W",
                "X",
                "Y",
                "Z",
                " ",
                "$",
                "%",
                "*",
                "+",
                "-",
                ".",
                "/",
                ":"
              ];
              function decodeAlphanumeric(stream2, size) {
                var bytes = [];
                var text = "";
                var characterCountSize = [9, 11, 13][size];
                var length = stream2.readBits(characterCountSize);
                while (length >= 2) {
                  var v = stream2.readBits(11);
                  var a = Math.floor(v / 45);
                  var b = v % 45;
                  bytes.push(AlphanumericCharacterCodes[a].charCodeAt(0), AlphanumericCharacterCodes[b].charCodeAt(0));
                  text += AlphanumericCharacterCodes[a] + AlphanumericCharacterCodes[b];
                  length -= 2;
                }
                if (length === 1) {
                  var a = stream2.readBits(6);
                  bytes.push(AlphanumericCharacterCodes[a].charCodeAt(0));
                  text += AlphanumericCharacterCodes[a];
                }
                return { bytes, text };
              }
              function decodeByte(stream2, size) {
                var bytes = [];
                var text = "";
                var characterCountSize = [8, 16, 16][size];
                var length = stream2.readBits(characterCountSize);
                for (var i4 = 0; i4 < length; i4++) {
                  var b = stream2.readBits(8);
                  bytes.push(b);
                }
                try {
                  text += decodeURIComponent(bytes.map(function(b2) {
                    return "%" + ("0" + b2.toString(16)).substr(-2);
                  }).join(""));
                } catch (_a) {
                }
                return { bytes, text };
              }
              function decodeKanji(stream2, size) {
                var bytes = [];
                var text = "";
                var characterCountSize = [8, 10, 12][size];
                var length = stream2.readBits(characterCountSize);
                for (var i4 = 0; i4 < length; i4++) {
                  var k = stream2.readBits(13);
                  var c = Math.floor(k / 192) << 8 | k % 192;
                  if (c < 7936) {
                    c += 33088;
                  } else {
                    c += 49472;
                  }
                  bytes.push(c >> 8, c & 255);
                  text += String.fromCharCode(shiftJISTable_1.shiftJISTable[c]);
                }
                return { bytes, text };
              }
              function decode4(data, version) {
                var _a, _b, _c, _d;
                var stream2 = new BitStream_1.BitStream(data);
                var size = version <= 9 ? 0 : version <= 26 ? 1 : 2;
                var result = {
                  text: "",
                  bytes: [],
                  chunks: [],
                  version
                };
                while (stream2.available() >= 4) {
                  var mode = stream2.readBits(4);
                  if (mode === ModeByte.Terminator) {
                    return result;
                  } else if (mode === ModeByte.ECI) {
                    if (stream2.readBits(1) === 0) {
                      result.chunks.push({
                        type: Mode.ECI,
                        assignmentNumber: stream2.readBits(7)
                      });
                    } else if (stream2.readBits(1) === 0) {
                      result.chunks.push({
                        type: Mode.ECI,
                        assignmentNumber: stream2.readBits(14)
                      });
                    } else if (stream2.readBits(1) === 0) {
                      result.chunks.push({
                        type: Mode.ECI,
                        assignmentNumber: stream2.readBits(21)
                      });
                    } else {
                      result.chunks.push({
                        type: Mode.ECI,
                        assignmentNumber: -1
                      });
                    }
                  } else if (mode === ModeByte.Numeric) {
                    var numericResult = decodeNumeric(stream2, size);
                    result.text += numericResult.text;
                    (_a = result.bytes).push.apply(_a, numericResult.bytes);
                    result.chunks.push({
                      type: Mode.Numeric,
                      text: numericResult.text
                    });
                  } else if (mode === ModeByte.Alphanumeric) {
                    var alphanumericResult = decodeAlphanumeric(stream2, size);
                    result.text += alphanumericResult.text;
                    (_b = result.bytes).push.apply(_b, alphanumericResult.bytes);
                    result.chunks.push({
                      type: Mode.Alphanumeric,
                      text: alphanumericResult.text
                    });
                  } else if (mode === ModeByte.Byte) {
                    var byteResult = decodeByte(stream2, size);
                    result.text += byteResult.text;
                    (_c = result.bytes).push.apply(_c, byteResult.bytes);
                    result.chunks.push({
                      type: Mode.Byte,
                      bytes: byteResult.bytes,
                      text: byteResult.text
                    });
                  } else if (mode === ModeByte.Kanji) {
                    var kanjiResult = decodeKanji(stream2, size);
                    result.text += kanjiResult.text;
                    (_d = result.bytes).push.apply(_d, kanjiResult.bytes);
                    result.chunks.push({
                      type: Mode.Kanji,
                      bytes: kanjiResult.bytes,
                      text: kanjiResult.text
                    });
                  }
                }
                if (stream2.available() === 0 || stream2.readBits(stream2.available()) === 0) {
                  return result;
                }
              }
              exports2.decode = decode4;
            }),
            /* 7 */
            /***/
            (function(module2, exports2, __webpack_require__) {
              "use strict";
              Object.defineProperty(exports2, "__esModule", { value: true });
              var BitStream = (
                /** @class */
                (function() {
                  function BitStream2(bytes) {
                    this.byteOffset = 0;
                    this.bitOffset = 0;
                    this.bytes = bytes;
                  }
                  BitStream2.prototype.readBits = function(numBits) {
                    if (numBits < 1 || numBits > 32 || numBits > this.available()) {
                      throw new Error("Cannot read " + numBits.toString() + " bits");
                    }
                    var result = 0;
                    if (this.bitOffset > 0) {
                      var bitsLeft = 8 - this.bitOffset;
                      var toRead = numBits < bitsLeft ? numBits : bitsLeft;
                      var bitsToNotRead = bitsLeft - toRead;
                      var mask = 255 >> 8 - toRead << bitsToNotRead;
                      result = (this.bytes[this.byteOffset] & mask) >> bitsToNotRead;
                      numBits -= toRead;
                      this.bitOffset += toRead;
                      if (this.bitOffset === 8) {
                        this.bitOffset = 0;
                        this.byteOffset++;
                      }
                    }
                    if (numBits > 0) {
                      while (numBits >= 8) {
                        result = result << 8 | this.bytes[this.byteOffset] & 255;
                        this.byteOffset++;
                        numBits -= 8;
                      }
                      if (numBits > 0) {
                        var bitsToNotRead = 8 - numBits;
                        var mask = 255 >> bitsToNotRead << bitsToNotRead;
                        result = result << numBits | (this.bytes[this.byteOffset] & mask) >> bitsToNotRead;
                        this.bitOffset += numBits;
                      }
                    }
                    return result;
                  };
                  BitStream2.prototype.available = function() {
                    return 8 * (this.bytes.length - this.byteOffset) - this.bitOffset;
                  };
                  return BitStream2;
                })()
              );
              exports2.BitStream = BitStream;
            }),
            /* 8 */
            /***/
            (function(module2, exports2, __webpack_require__) {
              "use strict";
              Object.defineProperty(exports2, "__esModule", { value: true });
              exports2.shiftJISTable = {
                32: 32,
                33: 33,
                34: 34,
                35: 35,
                36: 36,
                37: 37,
                38: 38,
                39: 39,
                40: 40,
                41: 41,
                42: 42,
                43: 43,
                44: 44,
                45: 45,
                46: 46,
                47: 47,
                48: 48,
                49: 49,
                50: 50,
                51: 51,
                52: 52,
                53: 53,
                54: 54,
                55: 55,
                56: 56,
                57: 57,
                58: 58,
                59: 59,
                60: 60,
                61: 61,
                62: 62,
                63: 63,
                64: 64,
                65: 65,
                66: 66,
                67: 67,
                68: 68,
                69: 69,
                70: 70,
                71: 71,
                72: 72,
                73: 73,
                74: 74,
                75: 75,
                76: 76,
                77: 77,
                78: 78,
                79: 79,
                80: 80,
                81: 81,
                82: 82,
                83: 83,
                84: 84,
                85: 85,
                86: 86,
                87: 87,
                88: 88,
                89: 89,
                90: 90,
                91: 91,
                92: 165,
                93: 93,
                94: 94,
                95: 95,
                96: 96,
                97: 97,
                98: 98,
                99: 99,
                100: 100,
                101: 101,
                102: 102,
                103: 103,
                104: 104,
                105: 105,
                106: 106,
                107: 107,
                108: 108,
                109: 109,
                110: 110,
                111: 111,
                112: 112,
                113: 113,
                114: 114,
                115: 115,
                116: 116,
                117: 117,
                118: 118,
                119: 119,
                120: 120,
                121: 121,
                122: 122,
                123: 123,
                124: 124,
                125: 125,
                126: 8254,
                33088: 12288,
                33089: 12289,
                33090: 12290,
                33091: 65292,
                33092: 65294,
                33093: 12539,
                33094: 65306,
                33095: 65307,
                33096: 65311,
                33097: 65281,
                33098: 12443,
                33099: 12444,
                33100: 180,
                33101: 65344,
                33102: 168,
                33103: 65342,
                33104: 65507,
                33105: 65343,
                33106: 12541,
                33107: 12542,
                33108: 12445,
                33109: 12446,
                33110: 12291,
                33111: 20189,
                33112: 12293,
                33113: 12294,
                33114: 12295,
                33115: 12540,
                33116: 8213,
                33117: 8208,
                33118: 65295,
                33119: 92,
                33120: 12316,
                33121: 8214,
                33122: 65372,
                33123: 8230,
                33124: 8229,
                33125: 8216,
                33126: 8217,
                33127: 8220,
                33128: 8221,
                33129: 65288,
                33130: 65289,
                33131: 12308,
                33132: 12309,
                33133: 65339,
                33134: 65341,
                33135: 65371,
                33136: 65373,
                33137: 12296,
                33138: 12297,
                33139: 12298,
                33140: 12299,
                33141: 12300,
                33142: 12301,
                33143: 12302,
                33144: 12303,
                33145: 12304,
                33146: 12305,
                33147: 65291,
                33148: 8722,
                33149: 177,
                33150: 215,
                33152: 247,
                33153: 65309,
                33154: 8800,
                33155: 65308,
                33156: 65310,
                33157: 8806,
                33158: 8807,
                33159: 8734,
                33160: 8756,
                33161: 9794,
                33162: 9792,
                33163: 176,
                33164: 8242,
                33165: 8243,
                33166: 8451,
                33167: 65509,
                33168: 65284,
                33169: 162,
                33170: 163,
                33171: 65285,
                33172: 65283,
                33173: 65286,
                33174: 65290,
                33175: 65312,
                33176: 167,
                33177: 9734,
                33178: 9733,
                33179: 9675,
                33180: 9679,
                33181: 9678,
                33182: 9671,
                33183: 9670,
                33184: 9633,
                33185: 9632,
                33186: 9651,
                33187: 9650,
                33188: 9661,
                33189: 9660,
                33190: 8251,
                33191: 12306,
                33192: 8594,
                33193: 8592,
                33194: 8593,
                33195: 8595,
                33196: 12307,
                33208: 8712,
                33209: 8715,
                33210: 8838,
                33211: 8839,
                33212: 8834,
                33213: 8835,
                33214: 8746,
                33215: 8745,
                33224: 8743,
                33225: 8744,
                33226: 172,
                33227: 8658,
                33228: 8660,
                33229: 8704,
                33230: 8707,
                33242: 8736,
                33243: 8869,
                33244: 8978,
                33245: 8706,
                33246: 8711,
                33247: 8801,
                33248: 8786,
                33249: 8810,
                33250: 8811,
                33251: 8730,
                33252: 8765,
                33253: 8733,
                33254: 8757,
                33255: 8747,
                33256: 8748,
                33264: 8491,
                33265: 8240,
                33266: 9839,
                33267: 9837,
                33268: 9834,
                33269: 8224,
                33270: 8225,
                33271: 182,
                33276: 9711,
                33359: 65296,
                33360: 65297,
                33361: 65298,
                33362: 65299,
                33363: 65300,
                33364: 65301,
                33365: 65302,
                33366: 65303,
                33367: 65304,
                33368: 65305,
                33376: 65313,
                33377: 65314,
                33378: 65315,
                33379: 65316,
                33380: 65317,
                33381: 65318,
                33382: 65319,
                33383: 65320,
                33384: 65321,
                33385: 65322,
                33386: 65323,
                33387: 65324,
                33388: 65325,
                33389: 65326,
                33390: 65327,
                33391: 65328,
                33392: 65329,
                33393: 65330,
                33394: 65331,
                33395: 65332,
                33396: 65333,
                33397: 65334,
                33398: 65335,
                33399: 65336,
                33400: 65337,
                33401: 65338,
                33409: 65345,
                33410: 65346,
                33411: 65347,
                33412: 65348,
                33413: 65349,
                33414: 65350,
                33415: 65351,
                33416: 65352,
                33417: 65353,
                33418: 65354,
                33419: 65355,
                33420: 65356,
                33421: 65357,
                33422: 65358,
                33423: 65359,
                33424: 65360,
                33425: 65361,
                33426: 65362,
                33427: 65363,
                33428: 65364,
                33429: 65365,
                33430: 65366,
                33431: 65367,
                33432: 65368,
                33433: 65369,
                33434: 65370,
                33439: 12353,
                33440: 12354,
                33441: 12355,
                33442: 12356,
                33443: 12357,
                33444: 12358,
                33445: 12359,
                33446: 12360,
                33447: 12361,
                33448: 12362,
                33449: 12363,
                33450: 12364,
                33451: 12365,
                33452: 12366,
                33453: 12367,
                33454: 12368,
                33455: 12369,
                33456: 12370,
                33457: 12371,
                33458: 12372,
                33459: 12373,
                33460: 12374,
                33461: 12375,
                33462: 12376,
                33463: 12377,
                33464: 12378,
                33465: 12379,
                33466: 12380,
                33467: 12381,
                33468: 12382,
                33469: 12383,
                33470: 12384,
                33471: 12385,
                33472: 12386,
                33473: 12387,
                33474: 12388,
                33475: 12389,
                33476: 12390,
                33477: 12391,
                33478: 12392,
                33479: 12393,
                33480: 12394,
                33481: 12395,
                33482: 12396,
                33483: 12397,
                33484: 12398,
                33485: 12399,
                33486: 12400,
                33487: 12401,
                33488: 12402,
                33489: 12403,
                33490: 12404,
                33491: 12405,
                33492: 12406,
                33493: 12407,
                33494: 12408,
                33495: 12409,
                33496: 12410,
                33497: 12411,
                33498: 12412,
                33499: 12413,
                33500: 12414,
                33501: 12415,
                33502: 12416,
                33503: 12417,
                33504: 12418,
                33505: 12419,
                33506: 12420,
                33507: 12421,
                33508: 12422,
                33509: 12423,
                33510: 12424,
                33511: 12425,
                33512: 12426,
                33513: 12427,
                33514: 12428,
                33515: 12429,
                33516: 12430,
                33517: 12431,
                33518: 12432,
                33519: 12433,
                33520: 12434,
                33521: 12435,
                33600: 12449,
                33601: 12450,
                33602: 12451,
                33603: 12452,
                33604: 12453,
                33605: 12454,
                33606: 12455,
                33607: 12456,
                33608: 12457,
                33609: 12458,
                33610: 12459,
                33611: 12460,
                33612: 12461,
                33613: 12462,
                33614: 12463,
                33615: 12464,
                33616: 12465,
                33617: 12466,
                33618: 12467,
                33619: 12468,
                33620: 12469,
                33621: 12470,
                33622: 12471,
                33623: 12472,
                33624: 12473,
                33625: 12474,
                33626: 12475,
                33627: 12476,
                33628: 12477,
                33629: 12478,
                33630: 12479,
                33631: 12480,
                33632: 12481,
                33633: 12482,
                33634: 12483,
                33635: 12484,
                33636: 12485,
                33637: 12486,
                33638: 12487,
                33639: 12488,
                33640: 12489,
                33641: 12490,
                33642: 12491,
                33643: 12492,
                33644: 12493,
                33645: 12494,
                33646: 12495,
                33647: 12496,
                33648: 12497,
                33649: 12498,
                33650: 12499,
                33651: 12500,
                33652: 12501,
                33653: 12502,
                33654: 12503,
                33655: 12504,
                33656: 12505,
                33657: 12506,
                33658: 12507,
                33659: 12508,
                33660: 12509,
                33661: 12510,
                33662: 12511,
                33664: 12512,
                33665: 12513,
                33666: 12514,
                33667: 12515,
                33668: 12516,
                33669: 12517,
                33670: 12518,
                33671: 12519,
                33672: 12520,
                33673: 12521,
                33674: 12522,
                33675: 12523,
                33676: 12524,
                33677: 12525,
                33678: 12526,
                33679: 12527,
                33680: 12528,
                33681: 12529,
                33682: 12530,
                33683: 12531,
                33684: 12532,
                33685: 12533,
                33686: 12534,
                33695: 913,
                33696: 914,
                33697: 915,
                33698: 916,
                33699: 917,
                33700: 918,
                33701: 919,
                33702: 920,
                33703: 921,
                33704: 922,
                33705: 923,
                33706: 924,
                33707: 925,
                33708: 926,
                33709: 927,
                33710: 928,
                33711: 929,
                33712: 931,
                33713: 932,
                33714: 933,
                33715: 934,
                33716: 935,
                33717: 936,
                33718: 937,
                33727: 945,
                33728: 946,
                33729: 947,
                33730: 948,
                33731: 949,
                33732: 950,
                33733: 951,
                33734: 952,
                33735: 953,
                33736: 954,
                33737: 955,
                33738: 956,
                33739: 957,
                33740: 958,
                33741: 959,
                33742: 960,
                33743: 961,
                33744: 963,
                33745: 964,
                33746: 965,
                33747: 966,
                33748: 967,
                33749: 968,
                33750: 969,
                33856: 1040,
                33857: 1041,
                33858: 1042,
                33859: 1043,
                33860: 1044,
                33861: 1045,
                33862: 1025,
                33863: 1046,
                33864: 1047,
                33865: 1048,
                33866: 1049,
                33867: 1050,
                33868: 1051,
                33869: 1052,
                33870: 1053,
                33871: 1054,
                33872: 1055,
                33873: 1056,
                33874: 1057,
                33875: 1058,
                33876: 1059,
                33877: 1060,
                33878: 1061,
                33879: 1062,
                33880: 1063,
                33881: 1064,
                33882: 1065,
                33883: 1066,
                33884: 1067,
                33885: 1068,
                33886: 1069,
                33887: 1070,
                33888: 1071,
                33904: 1072,
                33905: 1073,
                33906: 1074,
                33907: 1075,
                33908: 1076,
                33909: 1077,
                33910: 1105,
                33911: 1078,
                33912: 1079,
                33913: 1080,
                33914: 1081,
                33915: 1082,
                33916: 1083,
                33917: 1084,
                33918: 1085,
                33920: 1086,
                33921: 1087,
                33922: 1088,
                33923: 1089,
                33924: 1090,
                33925: 1091,
                33926: 1092,
                33927: 1093,
                33928: 1094,
                33929: 1095,
                33930: 1096,
                33931: 1097,
                33932: 1098,
                33933: 1099,
                33934: 1100,
                33935: 1101,
                33936: 1102,
                33937: 1103,
                33951: 9472,
                33952: 9474,
                33953: 9484,
                33954: 9488,
                33955: 9496,
                33956: 9492,
                33957: 9500,
                33958: 9516,
                33959: 9508,
                33960: 9524,
                33961: 9532,
                33962: 9473,
                33963: 9475,
                33964: 9487,
                33965: 9491,
                33966: 9499,
                33967: 9495,
                33968: 9507,
                33969: 9523,
                33970: 9515,
                33971: 9531,
                33972: 9547,
                33973: 9504,
                33974: 9519,
                33975: 9512,
                33976: 9527,
                33977: 9535,
                33978: 9501,
                33979: 9520,
                33980: 9509,
                33981: 9528,
                33982: 9538,
                34975: 20124,
                34976: 21782,
                34977: 23043,
                34978: 38463,
                34979: 21696,
                34980: 24859,
                34981: 25384,
                34982: 23030,
                34983: 36898,
                34984: 33909,
                34985: 33564,
                34986: 31312,
                34987: 24746,
                34988: 25569,
                34989: 28197,
                34990: 26093,
                34991: 33894,
                34992: 33446,
                34993: 39925,
                34994: 26771,
                34995: 22311,
                34996: 26017,
                34997: 25201,
                34998: 23451,
                34999: 22992,
                35e3: 34427,
                35001: 39156,
                35002: 32098,
                35003: 32190,
                35004: 39822,
                35005: 25110,
                35006: 31903,
                35007: 34999,
                35008: 23433,
                35009: 24245,
                35010: 25353,
                35011: 26263,
                35012: 26696,
                35013: 38343,
                35014: 38797,
                35015: 26447,
                35016: 20197,
                35017: 20234,
                35018: 20301,
                35019: 20381,
                35020: 20553,
                35021: 22258,
                35022: 22839,
                35023: 22996,
                35024: 23041,
                35025: 23561,
                35026: 24799,
                35027: 24847,
                35028: 24944,
                35029: 26131,
                35030: 26885,
                35031: 28858,
                35032: 30031,
                35033: 30064,
                35034: 31227,
                35035: 32173,
                35036: 32239,
                35037: 32963,
                35038: 33806,
                35039: 34915,
                35040: 35586,
                35041: 36949,
                35042: 36986,
                35043: 21307,
                35044: 20117,
                35045: 20133,
                35046: 22495,
                35047: 32946,
                35048: 37057,
                35049: 30959,
                35050: 19968,
                35051: 22769,
                35052: 28322,
                35053: 36920,
                35054: 31282,
                35055: 33576,
                35056: 33419,
                35057: 39983,
                35058: 20801,
                35059: 21360,
                35060: 21693,
                35061: 21729,
                35062: 22240,
                35063: 23035,
                35064: 24341,
                35065: 39154,
                35066: 28139,
                35067: 32996,
                35068: 34093,
                35136: 38498,
                35137: 38512,
                35138: 38560,
                35139: 38907,
                35140: 21515,
                35141: 21491,
                35142: 23431,
                35143: 28879,
                35144: 32701,
                35145: 36802,
                35146: 38632,
                35147: 21359,
                35148: 40284,
                35149: 31418,
                35150: 19985,
                35151: 30867,
                35152: 33276,
                35153: 28198,
                35154: 22040,
                35155: 21764,
                35156: 27421,
                35157: 34074,
                35158: 39995,
                35159: 23013,
                35160: 21417,
                35161: 28006,
                35162: 29916,
                35163: 38287,
                35164: 22082,
                35165: 20113,
                35166: 36939,
                35167: 38642,
                35168: 33615,
                35169: 39180,
                35170: 21473,
                35171: 21942,
                35172: 23344,
                35173: 24433,
                35174: 26144,
                35175: 26355,
                35176: 26628,
                35177: 27704,
                35178: 27891,
                35179: 27945,
                35180: 29787,
                35181: 30408,
                35182: 31310,
                35183: 38964,
                35184: 33521,
                35185: 34907,
                35186: 35424,
                35187: 37613,
                35188: 28082,
                35189: 30123,
                35190: 30410,
                35191: 39365,
                35192: 24742,
                35193: 35585,
                35194: 36234,
                35195: 38322,
                35196: 27022,
                35197: 21421,
                35198: 20870,
                35200: 22290,
                35201: 22576,
                35202: 22852,
                35203: 23476,
                35204: 24310,
                35205: 24616,
                35206: 25513,
                35207: 25588,
                35208: 27839,
                35209: 28436,
                35210: 28814,
                35211: 28948,
                35212: 29017,
                35213: 29141,
                35214: 29503,
                35215: 32257,
                35216: 33398,
                35217: 33489,
                35218: 34199,
                35219: 36960,
                35220: 37467,
                35221: 40219,
                35222: 22633,
                35223: 26044,
                35224: 27738,
                35225: 29989,
                35226: 20985,
                35227: 22830,
                35228: 22885,
                35229: 24448,
                35230: 24540,
                35231: 25276,
                35232: 26106,
                35233: 27178,
                35234: 27431,
                35235: 27572,
                35236: 29579,
                35237: 32705,
                35238: 35158,
                35239: 40236,
                35240: 40206,
                35241: 40644,
                35242: 23713,
                35243: 27798,
                35244: 33659,
                35245: 20740,
                35246: 23627,
                35247: 25014,
                35248: 33222,
                35249: 26742,
                35250: 29281,
                35251: 20057,
                35252: 20474,
                35253: 21368,
                35254: 24681,
                35255: 28201,
                35256: 31311,
                35257: 38899,
                35258: 19979,
                35259: 21270,
                35260: 20206,
                35261: 20309,
                35262: 20285,
                35263: 20385,
                35264: 20339,
                35265: 21152,
                35266: 21487,
                35267: 22025,
                35268: 22799,
                35269: 23233,
                35270: 23478,
                35271: 23521,
                35272: 31185,
                35273: 26247,
                35274: 26524,
                35275: 26550,
                35276: 27468,
                35277: 27827,
                35278: 28779,
                35279: 29634,
                35280: 31117,
                35281: 31166,
                35282: 31292,
                35283: 31623,
                35284: 33457,
                35285: 33499,
                35286: 33540,
                35287: 33655,
                35288: 33775,
                35289: 33747,
                35290: 34662,
                35291: 35506,
                35292: 22057,
                35293: 36008,
                35294: 36838,
                35295: 36942,
                35296: 38686,
                35297: 34442,
                35298: 20420,
                35299: 23784,
                35300: 25105,
                35301: 29273,
                35302: 30011,
                35303: 33253,
                35304: 33469,
                35305: 34558,
                35306: 36032,
                35307: 38597,
                35308: 39187,
                35309: 39381,
                35310: 20171,
                35311: 20250,
                35312: 35299,
                35313: 22238,
                35314: 22602,
                35315: 22730,
                35316: 24315,
                35317: 24555,
                35318: 24618,
                35319: 24724,
                35320: 24674,
                35321: 25040,
                35322: 25106,
                35323: 25296,
                35324: 25913,
                35392: 39745,
                35393: 26214,
                35394: 26800,
                35395: 28023,
                35396: 28784,
                35397: 30028,
                35398: 30342,
                35399: 32117,
                35400: 33445,
                35401: 34809,
                35402: 38283,
                35403: 38542,
                35404: 35997,
                35405: 20977,
                35406: 21182,
                35407: 22806,
                35408: 21683,
                35409: 23475,
                35410: 23830,
                35411: 24936,
                35412: 27010,
                35413: 28079,
                35414: 30861,
                35415: 33995,
                35416: 34903,
                35417: 35442,
                35418: 37799,
                35419: 39608,
                35420: 28012,
                35421: 39336,
                35422: 34521,
                35423: 22435,
                35424: 26623,
                35425: 34510,
                35426: 37390,
                35427: 21123,
                35428: 22151,
                35429: 21508,
                35430: 24275,
                35431: 25313,
                35432: 25785,
                35433: 26684,
                35434: 26680,
                35435: 27579,
                35436: 29554,
                35437: 30906,
                35438: 31339,
                35439: 35226,
                35440: 35282,
                35441: 36203,
                35442: 36611,
                35443: 37101,
                35444: 38307,
                35445: 38548,
                35446: 38761,
                35447: 23398,
                35448: 23731,
                35449: 27005,
                35450: 38989,
                35451: 38990,
                35452: 25499,
                35453: 31520,
                35454: 27179,
                35456: 27263,
                35457: 26806,
                35458: 39949,
                35459: 28511,
                35460: 21106,
                35461: 21917,
                35462: 24688,
                35463: 25324,
                35464: 27963,
                35465: 28167,
                35466: 28369,
                35467: 33883,
                35468: 35088,
                35469: 36676,
                35470: 19988,
                35471: 39993,
                35472: 21494,
                35473: 26907,
                35474: 27194,
                35475: 38788,
                35476: 26666,
                35477: 20828,
                35478: 31427,
                35479: 33970,
                35480: 37340,
                35481: 37772,
                35482: 22107,
                35483: 40232,
                35484: 26658,
                35485: 33541,
                35486: 33841,
                35487: 31909,
                35488: 21e3,
                35489: 33477,
                35490: 29926,
                35491: 20094,
                35492: 20355,
                35493: 20896,
                35494: 23506,
                35495: 21002,
                35496: 21208,
                35497: 21223,
                35498: 24059,
                35499: 21914,
                35500: 22570,
                35501: 23014,
                35502: 23436,
                35503: 23448,
                35504: 23515,
                35505: 24178,
                35506: 24185,
                35507: 24739,
                35508: 24863,
                35509: 24931,
                35510: 25022,
                35511: 25563,
                35512: 25954,
                35513: 26577,
                35514: 26707,
                35515: 26874,
                35516: 27454,
                35517: 27475,
                35518: 27735,
                35519: 28450,
                35520: 28567,
                35521: 28485,
                35522: 29872,
                35523: 29976,
                35524: 30435,
                35525: 30475,
                35526: 31487,
                35527: 31649,
                35528: 31777,
                35529: 32233,
                35530: 32566,
                35531: 32752,
                35532: 32925,
                35533: 33382,
                35534: 33694,
                35535: 35251,
                35536: 35532,
                35537: 36011,
                35538: 36996,
                35539: 37969,
                35540: 38291,
                35541: 38289,
                35542: 38306,
                35543: 38501,
                35544: 38867,
                35545: 39208,
                35546: 33304,
                35547: 20024,
                35548: 21547,
                35549: 23736,
                35550: 24012,
                35551: 29609,
                35552: 30284,
                35553: 30524,
                35554: 23721,
                35555: 32747,
                35556: 36107,
                35557: 38593,
                35558: 38929,
                35559: 38996,
                35560: 39e3,
                35561: 20225,
                35562: 20238,
                35563: 21361,
                35564: 21916,
                35565: 22120,
                35566: 22522,
                35567: 22855,
                35568: 23305,
                35569: 23492,
                35570: 23696,
                35571: 24076,
                35572: 24190,
                35573: 24524,
                35574: 25582,
                35575: 26426,
                35576: 26071,
                35577: 26082,
                35578: 26399,
                35579: 26827,
                35580: 26820,
                35648: 27231,
                35649: 24112,
                35650: 27589,
                35651: 27671,
                35652: 27773,
                35653: 30079,
                35654: 31048,
                35655: 23395,
                35656: 31232,
                35657: 32e3,
                35658: 24509,
                35659: 35215,
                35660: 35352,
                35661: 36020,
                35662: 36215,
                35663: 36556,
                35664: 36637,
                35665: 39138,
                35666: 39438,
                35667: 39740,
                35668: 20096,
                35669: 20605,
                35670: 20736,
                35671: 22931,
                35672: 23452,
                35673: 25135,
                35674: 25216,
                35675: 25836,
                35676: 27450,
                35677: 29344,
                35678: 30097,
                35679: 31047,
                35680: 32681,
                35681: 34811,
                35682: 35516,
                35683: 35696,
                35684: 25516,
                35685: 33738,
                35686: 38816,
                35687: 21513,
                35688: 21507,
                35689: 21931,
                35690: 26708,
                35691: 27224,
                35692: 35440,
                35693: 30759,
                35694: 26485,
                35695: 40653,
                35696: 21364,
                35697: 23458,
                35698: 33050,
                35699: 34384,
                35700: 36870,
                35701: 19992,
                35702: 20037,
                35703: 20167,
                35704: 20241,
                35705: 21450,
                35706: 21560,
                35707: 23470,
                35708: 24339,
                35709: 24613,
                35710: 25937,
                35712: 26429,
                35713: 27714,
                35714: 27762,
                35715: 27875,
                35716: 28792,
                35717: 29699,
                35718: 31350,
                35719: 31406,
                35720: 31496,
                35721: 32026,
                35722: 31998,
                35723: 32102,
                35724: 26087,
                35725: 29275,
                35726: 21435,
                35727: 23621,
                35728: 24040,
                35729: 25298,
                35730: 25312,
                35731: 25369,
                35732: 28192,
                35733: 34394,
                35734: 35377,
                35735: 36317,
                35736: 37624,
                35737: 28417,
                35738: 31142,
                35739: 39770,
                35740: 20136,
                35741: 20139,
                35742: 20140,
                35743: 20379,
                35744: 20384,
                35745: 20689,
                35746: 20807,
                35747: 31478,
                35748: 20849,
                35749: 20982,
                35750: 21332,
                35751: 21281,
                35752: 21375,
                35753: 21483,
                35754: 21932,
                35755: 22659,
                35756: 23777,
                35757: 24375,
                35758: 24394,
                35759: 24623,
                35760: 24656,
                35761: 24685,
                35762: 25375,
                35763: 25945,
                35764: 27211,
                35765: 27841,
                35766: 29378,
                35767: 29421,
                35768: 30703,
                35769: 33016,
                35770: 33029,
                35771: 33288,
                35772: 34126,
                35773: 37111,
                35774: 37857,
                35775: 38911,
                35776: 39255,
                35777: 39514,
                35778: 20208,
                35779: 20957,
                35780: 23597,
                35781: 26241,
                35782: 26989,
                35783: 23616,
                35784: 26354,
                35785: 26997,
                35786: 29577,
                35787: 26704,
                35788: 31873,
                35789: 20677,
                35790: 21220,
                35791: 22343,
                35792: 24062,
                35793: 37670,
                35794: 26020,
                35795: 27427,
                35796: 27453,
                35797: 29748,
                35798: 31105,
                35799: 31165,
                35800: 31563,
                35801: 32202,
                35802: 33465,
                35803: 33740,
                35804: 34943,
                35805: 35167,
                35806: 35641,
                35807: 36817,
                35808: 37329,
                35809: 21535,
                35810: 37504,
                35811: 20061,
                35812: 20534,
                35813: 21477,
                35814: 21306,
                35815: 29399,
                35816: 29590,
                35817: 30697,
                35818: 33510,
                35819: 36527,
                35820: 39366,
                35821: 39368,
                35822: 39378,
                35823: 20855,
                35824: 24858,
                35825: 34398,
                35826: 21936,
                35827: 31354,
                35828: 20598,
                35829: 23507,
                35830: 36935,
                35831: 38533,
                35832: 20018,
                35833: 27355,
                35834: 37351,
                35835: 23633,
                35836: 23624,
                35904: 25496,
                35905: 31391,
                35906: 27795,
                35907: 38772,
                35908: 36705,
                35909: 31402,
                35910: 29066,
                35911: 38536,
                35912: 31874,
                35913: 26647,
                35914: 32368,
                35915: 26705,
                35916: 37740,
                35917: 21234,
                35918: 21531,
                35919: 34219,
                35920: 35347,
                35921: 32676,
                35922: 36557,
                35923: 37089,
                35924: 21350,
                35925: 34952,
                35926: 31041,
                35927: 20418,
                35928: 20670,
                35929: 21009,
                35930: 20804,
                35931: 21843,
                35932: 22317,
                35933: 29674,
                35934: 22411,
                35935: 22865,
                35936: 24418,
                35937: 24452,
                35938: 24693,
                35939: 24950,
                35940: 24935,
                35941: 25001,
                35942: 25522,
                35943: 25658,
                35944: 25964,
                35945: 26223,
                35946: 26690,
                35947: 28179,
                35948: 30054,
                35949: 31293,
                35950: 31995,
                35951: 32076,
                35952: 32153,
                35953: 32331,
                35954: 32619,
                35955: 33550,
                35956: 33610,
                35957: 34509,
                35958: 35336,
                35959: 35427,
                35960: 35686,
                35961: 36605,
                35962: 38938,
                35963: 40335,
                35964: 33464,
                35965: 36814,
                35966: 39912,
                35968: 21127,
                35969: 25119,
                35970: 25731,
                35971: 28608,
                35972: 38553,
                35973: 26689,
                35974: 20625,
                35975: 27424,
                35976: 27770,
                35977: 28500,
                35978: 31348,
                35979: 32080,
                35980: 34880,
                35981: 35363,
                35982: 26376,
                35983: 20214,
                35984: 20537,
                35985: 20518,
                35986: 20581,
                35987: 20860,
                35988: 21048,
                35989: 21091,
                35990: 21927,
                35991: 22287,
                35992: 22533,
                35993: 23244,
                35994: 24314,
                35995: 25010,
                35996: 25080,
                35997: 25331,
                35998: 25458,
                35999: 26908,
                36e3: 27177,
                36001: 29309,
                36002: 29356,
                36003: 29486,
                36004: 30740,
                36005: 30831,
                36006: 32121,
                36007: 30476,
                36008: 32937,
                36009: 35211,
                36010: 35609,
                36011: 36066,
                36012: 36562,
                36013: 36963,
                36014: 37749,
                36015: 38522,
                36016: 38997,
                36017: 39443,
                36018: 40568,
                36019: 20803,
                36020: 21407,
                36021: 21427,
                36022: 24187,
                36023: 24358,
                36024: 28187,
                36025: 28304,
                36026: 29572,
                36027: 29694,
                36028: 32067,
                36029: 33335,
                36030: 35328,
                36031: 35578,
                36032: 38480,
                36033: 20046,
                36034: 20491,
                36035: 21476,
                36036: 21628,
                36037: 22266,
                36038: 22993,
                36039: 23396,
                36040: 24049,
                36041: 24235,
                36042: 24359,
                36043: 25144,
                36044: 25925,
                36045: 26543,
                36046: 28246,
                36047: 29392,
                36048: 31946,
                36049: 34996,
                36050: 32929,
                36051: 32993,
                36052: 33776,
                36053: 34382,
                36054: 35463,
                36055: 36328,
                36056: 37431,
                36057: 38599,
                36058: 39015,
                36059: 40723,
                36060: 20116,
                36061: 20114,
                36062: 20237,
                36063: 21320,
                36064: 21577,
                36065: 21566,
                36066: 23087,
                36067: 24460,
                36068: 24481,
                36069: 24735,
                36070: 26791,
                36071: 27278,
                36072: 29786,
                36073: 30849,
                36074: 35486,
                36075: 35492,
                36076: 35703,
                36077: 37264,
                36078: 20062,
                36079: 39881,
                36080: 20132,
                36081: 20348,
                36082: 20399,
                36083: 20505,
                36084: 20502,
                36085: 20809,
                36086: 20844,
                36087: 21151,
                36088: 21177,
                36089: 21246,
                36090: 21402,
                36091: 21475,
                36092: 21521,
                36160: 21518,
                36161: 21897,
                36162: 22353,
                36163: 22434,
                36164: 22909,
                36165: 23380,
                36166: 23389,
                36167: 23439,
                36168: 24037,
                36169: 24039,
                36170: 24055,
                36171: 24184,
                36172: 24195,
                36173: 24218,
                36174: 24247,
                36175: 24344,
                36176: 24658,
                36177: 24908,
                36178: 25239,
                36179: 25304,
                36180: 25511,
                36181: 25915,
                36182: 26114,
                36183: 26179,
                36184: 26356,
                36185: 26477,
                36186: 26657,
                36187: 26775,
                36188: 27083,
                36189: 27743,
                36190: 27946,
                36191: 28009,
                36192: 28207,
                36193: 28317,
                36194: 30002,
                36195: 30343,
                36196: 30828,
                36197: 31295,
                36198: 31968,
                36199: 32005,
                36200: 32024,
                36201: 32094,
                36202: 32177,
                36203: 32789,
                36204: 32771,
                36205: 32943,
                36206: 32945,
                36207: 33108,
                36208: 33167,
                36209: 33322,
                36210: 33618,
                36211: 34892,
                36212: 34913,
                36213: 35611,
                36214: 36002,
                36215: 36092,
                36216: 37066,
                36217: 37237,
                36218: 37489,
                36219: 30783,
                36220: 37628,
                36221: 38308,
                36222: 38477,
                36224: 38917,
                36225: 39321,
                36226: 39640,
                36227: 40251,
                36228: 21083,
                36229: 21163,
                36230: 21495,
                36231: 21512,
                36232: 22741,
                36233: 25335,
                36234: 28640,
                36235: 35946,
                36236: 36703,
                36237: 40633,
                36238: 20811,
                36239: 21051,
                36240: 21578,
                36241: 22269,
                36242: 31296,
                36243: 37239,
                36244: 40288,
                36245: 40658,
                36246: 29508,
                36247: 28425,
                36248: 33136,
                36249: 29969,
                36250: 24573,
                36251: 24794,
                36252: 39592,
                36253: 29403,
                36254: 36796,
                36255: 27492,
                36256: 38915,
                36257: 20170,
                36258: 22256,
                36259: 22372,
                36260: 22718,
                36261: 23130,
                36262: 24680,
                36263: 25031,
                36264: 26127,
                36265: 26118,
                36266: 26681,
                36267: 26801,
                36268: 28151,
                36269: 30165,
                36270: 32058,
                36271: 33390,
                36272: 39746,
                36273: 20123,
                36274: 20304,
                36275: 21449,
                36276: 21766,
                36277: 23919,
                36278: 24038,
                36279: 24046,
                36280: 26619,
                36281: 27801,
                36282: 29811,
                36283: 30722,
                36284: 35408,
                36285: 37782,
                36286: 35039,
                36287: 22352,
                36288: 24231,
                36289: 25387,
                36290: 20661,
                36291: 20652,
                36292: 20877,
                36293: 26368,
                36294: 21705,
                36295: 22622,
                36296: 22971,
                36297: 23472,
                36298: 24425,
                36299: 25165,
                36300: 25505,
                36301: 26685,
                36302: 27507,
                36303: 28168,
                36304: 28797,
                36305: 37319,
                36306: 29312,
                36307: 30741,
                36308: 30758,
                36309: 31085,
                36310: 25998,
                36311: 32048,
                36312: 33756,
                36313: 35009,
                36314: 36617,
                36315: 38555,
                36316: 21092,
                36317: 22312,
                36318: 26448,
                36319: 32618,
                36320: 36001,
                36321: 20916,
                36322: 22338,
                36323: 38442,
                36324: 22586,
                36325: 27018,
                36326: 32948,
                36327: 21682,
                36328: 23822,
                36329: 22524,
                36330: 30869,
                36331: 40442,
                36332: 20316,
                36333: 21066,
                36334: 21643,
                36335: 25662,
                36336: 26152,
                36337: 26388,
                36338: 26613,
                36339: 31364,
                36340: 31574,
                36341: 32034,
                36342: 37679,
                36343: 26716,
                36344: 39853,
                36345: 31545,
                36346: 21273,
                36347: 20874,
                36348: 21047,
                36416: 23519,
                36417: 25334,
                36418: 25774,
                36419: 25830,
                36420: 26413,
                36421: 27578,
                36422: 34217,
                36423: 38609,
                36424: 30352,
                36425: 39894,
                36426: 25420,
                36427: 37638,
                36428: 39851,
                36429: 30399,
                36430: 26194,
                36431: 19977,
                36432: 20632,
                36433: 21442,
                36434: 23665,
                36435: 24808,
                36436: 25746,
                36437: 25955,
                36438: 26719,
                36439: 29158,
                36440: 29642,
                36441: 29987,
                36442: 31639,
                36443: 32386,
                36444: 34453,
                36445: 35715,
                36446: 36059,
                36447: 37240,
                36448: 39184,
                36449: 26028,
                36450: 26283,
                36451: 27531,
                36452: 20181,
                36453: 20180,
                36454: 20282,
                36455: 20351,
                36456: 21050,
                36457: 21496,
                36458: 21490,
                36459: 21987,
                36460: 22235,
                36461: 22763,
                36462: 22987,
                36463: 22985,
                36464: 23039,
                36465: 23376,
                36466: 23629,
                36467: 24066,
                36468: 24107,
                36469: 24535,
                36470: 24605,
                36471: 25351,
                36472: 25903,
                36473: 23388,
                36474: 26031,
                36475: 26045,
                36476: 26088,
                36477: 26525,
                36478: 27490,
                36480: 27515,
                36481: 27663,
                36482: 29509,
                36483: 31049,
                36484: 31169,
                36485: 31992,
                36486: 32025,
                36487: 32043,
                36488: 32930,
                36489: 33026,
                36490: 33267,
                36491: 35222,
                36492: 35422,
                36493: 35433,
                36494: 35430,
                36495: 35468,
                36496: 35566,
                36497: 36039,
                36498: 36060,
                36499: 38604,
                36500: 39164,
                36501: 27503,
                36502: 20107,
                36503: 20284,
                36504: 20365,
                36505: 20816,
                36506: 23383,
                36507: 23546,
                36508: 24904,
                36509: 25345,
                36510: 26178,
                36511: 27425,
                36512: 28363,
                36513: 27835,
                36514: 29246,
                36515: 29885,
                36516: 30164,
                36517: 30913,
                36518: 31034,
                36519: 32780,
                36520: 32819,
                36521: 33258,
                36522: 33940,
                36523: 36766,
                36524: 27728,
                36525: 40575,
                36526: 24335,
                36527: 35672,
                36528: 40235,
                36529: 31482,
                36530: 36600,
                36531: 23437,
                36532: 38635,
                36533: 19971,
                36534: 21489,
                36535: 22519,
                36536: 22833,
                36537: 23241,
                36538: 23460,
                36539: 24713,
                36540: 28287,
                36541: 28422,
                36542: 30142,
                36543: 36074,
                36544: 23455,
                36545: 34048,
                36546: 31712,
                36547: 20594,
                36548: 26612,
                36549: 33437,
                36550: 23649,
                36551: 34122,
                36552: 32286,
                36553: 33294,
                36554: 20889,
                36555: 23556,
                36556: 25448,
                36557: 36198,
                36558: 26012,
                36559: 29038,
                36560: 31038,
                36561: 32023,
                36562: 32773,
                36563: 35613,
                36564: 36554,
                36565: 36974,
                36566: 34503,
                36567: 37034,
                36568: 20511,
                36569: 21242,
                36570: 23610,
                36571: 26451,
                36572: 28796,
                36573: 29237,
                36574: 37196,
                36575: 37320,
                36576: 37675,
                36577: 33509,
                36578: 23490,
                36579: 24369,
                36580: 24825,
                36581: 20027,
                36582: 21462,
                36583: 23432,
                36584: 25163,
                36585: 26417,
                36586: 27530,
                36587: 29417,
                36588: 29664,
                36589: 31278,
                36590: 33131,
                36591: 36259,
                36592: 37202,
                36593: 39318,
                36594: 20754,
                36595: 21463,
                36596: 21610,
                36597: 23551,
                36598: 25480,
                36599: 27193,
                36600: 32172,
                36601: 38656,
                36602: 22234,
                36603: 21454,
                36604: 21608,
                36672: 23447,
                36673: 23601,
                36674: 24030,
                36675: 20462,
                36676: 24833,
                36677: 25342,
                36678: 27954,
                36679: 31168,
                36680: 31179,
                36681: 32066,
                36682: 32333,
                36683: 32722,
                36684: 33261,
                36685: 33311,
                36686: 33936,
                36687: 34886,
                36688: 35186,
                36689: 35728,
                36690: 36468,
                36691: 36655,
                36692: 36913,
                36693: 37195,
                36694: 37228,
                36695: 38598,
                36696: 37276,
                36697: 20160,
                36698: 20303,
                36699: 20805,
                36700: 21313,
                36701: 24467,
                36702: 25102,
                36703: 26580,
                36704: 27713,
                36705: 28171,
                36706: 29539,
                36707: 32294,
                36708: 37325,
                36709: 37507,
                36710: 21460,
                36711: 22809,
                36712: 23487,
                36713: 28113,
                36714: 31069,
                36715: 32302,
                36716: 31899,
                36717: 22654,
                36718: 29087,
                36719: 20986,
                36720: 34899,
                36721: 36848,
                36722: 20426,
                36723: 23803,
                36724: 26149,
                36725: 30636,
                36726: 31459,
                36727: 33308,
                36728: 39423,
                36729: 20934,
                36730: 24490,
                36731: 26092,
                36732: 26991,
                36733: 27529,
                36734: 28147,
                36736: 28310,
                36737: 28516,
                36738: 30462,
                36739: 32020,
                36740: 24033,
                36741: 36981,
                36742: 37255,
                36743: 38918,
                36744: 20966,
                36745: 21021,
                36746: 25152,
                36747: 26257,
                36748: 26329,
                36749: 28186,
                36750: 24246,
                36751: 32210,
                36752: 32626,
                36753: 26360,
                36754: 34223,
                36755: 34295,
                36756: 35576,
                36757: 21161,
                36758: 21465,
                36759: 22899,
                36760: 24207,
                36761: 24464,
                36762: 24661,
                36763: 37604,
                36764: 38500,
                36765: 20663,
                36766: 20767,
                36767: 21213,
                36768: 21280,
                36769: 21319,
                36770: 21484,
                36771: 21736,
                36772: 21830,
                36773: 21809,
                36774: 22039,
                36775: 22888,
                36776: 22974,
                36777: 23100,
                36778: 23477,
                36779: 23558,
                36780: 23567,
                36781: 23569,
                36782: 23578,
                36783: 24196,
                36784: 24202,
                36785: 24288,
                36786: 24432,
                36787: 25215,
                36788: 25220,
                36789: 25307,
                36790: 25484,
                36791: 25463,
                36792: 26119,
                36793: 26124,
                36794: 26157,
                36795: 26230,
                36796: 26494,
                36797: 26786,
                36798: 27167,
                36799: 27189,
                36800: 27836,
                36801: 28040,
                36802: 28169,
                36803: 28248,
                36804: 28988,
                36805: 28966,
                36806: 29031,
                36807: 30151,
                36808: 30465,
                36809: 30813,
                36810: 30977,
                36811: 31077,
                36812: 31216,
                36813: 31456,
                36814: 31505,
                36815: 31911,
                36816: 32057,
                36817: 32918,
                36818: 33750,
                36819: 33931,
                36820: 34121,
                36821: 34909,
                36822: 35059,
                36823: 35359,
                36824: 35388,
                36825: 35412,
                36826: 35443,
                36827: 35937,
                36828: 36062,
                36829: 37284,
                36830: 37478,
                36831: 37758,
                36832: 37912,
                36833: 38556,
                36834: 38808,
                36835: 19978,
                36836: 19976,
                36837: 19998,
                36838: 20055,
                36839: 20887,
                36840: 21104,
                36841: 22478,
                36842: 22580,
                36843: 22732,
                36844: 23330,
                36845: 24120,
                36846: 24773,
                36847: 25854,
                36848: 26465,
                36849: 26454,
                36850: 27972,
                36851: 29366,
                36852: 30067,
                36853: 31331,
                36854: 33976,
                36855: 35698,
                36856: 37304,
                36857: 37664,
                36858: 22065,
                36859: 22516,
                36860: 39166,
                36928: 25325,
                36929: 26893,
                36930: 27542,
                36931: 29165,
                36932: 32340,
                36933: 32887,
                36934: 33394,
                36935: 35302,
                36936: 39135,
                36937: 34645,
                36938: 36785,
                36939: 23611,
                36940: 20280,
                36941: 20449,
                36942: 20405,
                36943: 21767,
                36944: 23072,
                36945: 23517,
                36946: 23529,
                36947: 24515,
                36948: 24910,
                36949: 25391,
                36950: 26032,
                36951: 26187,
                36952: 26862,
                36953: 27035,
                36954: 28024,
                36955: 28145,
                36956: 30003,
                36957: 30137,
                36958: 30495,
                36959: 31070,
                36960: 31206,
                36961: 32051,
                36962: 33251,
                36963: 33455,
                36964: 34218,
                36965: 35242,
                36966: 35386,
                36967: 36523,
                36968: 36763,
                36969: 36914,
                36970: 37341,
                36971: 38663,
                36972: 20154,
                36973: 20161,
                36974: 20995,
                36975: 22645,
                36976: 22764,
                36977: 23563,
                36978: 29978,
                36979: 23613,
                36980: 33102,
                36981: 35338,
                36982: 36805,
                36983: 38499,
                36984: 38765,
                36985: 31525,
                36986: 35535,
                36987: 38920,
                36988: 37218,
                36989: 22259,
                36990: 21416,
                36992: 36887,
                36993: 21561,
                36994: 22402,
                36995: 24101,
                36996: 25512,
                36997: 27700,
                36998: 28810,
                36999: 30561,
                37e3: 31883,
                37001: 32736,
                37002: 34928,
                37003: 36930,
                37004: 37204,
                37005: 37648,
                37006: 37656,
                37007: 38543,
                37008: 29790,
                37009: 39620,
                37010: 23815,
                37011: 23913,
                37012: 25968,
                37013: 26530,
                37014: 36264,
                37015: 38619,
                37016: 25454,
                37017: 26441,
                37018: 26905,
                37019: 33733,
                37020: 38935,
                37021: 38592,
                37022: 35070,
                37023: 28548,
                37024: 25722,
                37025: 23544,
                37026: 19990,
                37027: 28716,
                37028: 30045,
                37029: 26159,
                37030: 20932,
                37031: 21046,
                37032: 21218,
                37033: 22995,
                37034: 24449,
                37035: 24615,
                37036: 25104,
                37037: 25919,
                37038: 25972,
                37039: 26143,
                37040: 26228,
                37041: 26866,
                37042: 26646,
                37043: 27491,
                37044: 28165,
                37045: 29298,
                37046: 29983,
                37047: 30427,
                37048: 31934,
                37049: 32854,
                37050: 22768,
                37051: 35069,
                37052: 35199,
                37053: 35488,
                37054: 35475,
                37055: 35531,
                37056: 36893,
                37057: 37266,
                37058: 38738,
                37059: 38745,
                37060: 25993,
                37061: 31246,
                37062: 33030,
                37063: 38587,
                37064: 24109,
                37065: 24796,
                37066: 25114,
                37067: 26021,
                37068: 26132,
                37069: 26512,
                37070: 30707,
                37071: 31309,
                37072: 31821,
                37073: 32318,
                37074: 33034,
                37075: 36012,
                37076: 36196,
                37077: 36321,
                37078: 36447,
                37079: 30889,
                37080: 20999,
                37081: 25305,
                37082: 25509,
                37083: 25666,
                37084: 25240,
                37085: 35373,
                37086: 31363,
                37087: 31680,
                37088: 35500,
                37089: 38634,
                37090: 32118,
                37091: 33292,
                37092: 34633,
                37093: 20185,
                37094: 20808,
                37095: 21315,
                37096: 21344,
                37097: 23459,
                37098: 23554,
                37099: 23574,
                37100: 24029,
                37101: 25126,
                37102: 25159,
                37103: 25776,
                37104: 26643,
                37105: 26676,
                37106: 27849,
                37107: 27973,
                37108: 27927,
                37109: 26579,
                37110: 28508,
                37111: 29006,
                37112: 29053,
                37113: 26059,
                37114: 31359,
                37115: 31661,
                37116: 32218,
                37184: 32330,
                37185: 32680,
                37186: 33146,
                37187: 33307,
                37188: 33337,
                37189: 34214,
                37190: 35438,
                37191: 36046,
                37192: 36341,
                37193: 36984,
                37194: 36983,
                37195: 37549,
                37196: 37521,
                37197: 38275,
                37198: 39854,
                37199: 21069,
                37200: 21892,
                37201: 28472,
                37202: 28982,
                37203: 20840,
                37204: 31109,
                37205: 32341,
                37206: 33203,
                37207: 31950,
                37208: 22092,
                37209: 22609,
                37210: 23720,
                37211: 25514,
                37212: 26366,
                37213: 26365,
                37214: 26970,
                37215: 29401,
                37216: 30095,
                37217: 30094,
                37218: 30990,
                37219: 31062,
                37220: 31199,
                37221: 31895,
                37222: 32032,
                37223: 32068,
                37224: 34311,
                37225: 35380,
                37226: 38459,
                37227: 36961,
                37228: 40736,
                37229: 20711,
                37230: 21109,
                37231: 21452,
                37232: 21474,
                37233: 20489,
                37234: 21930,
                37235: 22766,
                37236: 22863,
                37237: 29245,
                37238: 23435,
                37239: 23652,
                37240: 21277,
                37241: 24803,
                37242: 24819,
                37243: 25436,
                37244: 25475,
                37245: 25407,
                37246: 25531,
                37248: 25805,
                37249: 26089,
                37250: 26361,
                37251: 24035,
                37252: 27085,
                37253: 27133,
                37254: 28437,
                37255: 29157,
                37256: 20105,
                37257: 30185,
                37258: 30456,
                37259: 31379,
                37260: 31967,
                37261: 32207,
                37262: 32156,
                37263: 32865,
                37264: 33609,
                37265: 33624,
                37266: 33900,
                37267: 33980,
                37268: 34299,
                37269: 35013,
                37270: 36208,
                37271: 36865,
                37272: 36973,
                37273: 37783,
                37274: 38684,
                37275: 39442,
                37276: 20687,
                37277: 22679,
                37278: 24974,
                37279: 33235,
                37280: 34101,
                37281: 36104,
                37282: 36896,
                37283: 20419,
                37284: 20596,
                37285: 21063,
                37286: 21363,
                37287: 24687,
                37288: 25417,
                37289: 26463,
                37290: 28204,
                37291: 36275,
                37292: 36895,
                37293: 20439,
                37294: 23646,
                37295: 36042,
                37296: 26063,
                37297: 32154,
                37298: 21330,
                37299: 34966,
                37300: 20854,
                37301: 25539,
                37302: 23384,
                37303: 23403,
                37304: 23562,
                37305: 25613,
                37306: 26449,
                37307: 36956,
                37308: 20182,
                37309: 22810,
                37310: 22826,
                37311: 27760,
                37312: 35409,
                37313: 21822,
                37314: 22549,
                37315: 22949,
                37316: 24816,
                37317: 25171,
                37318: 26561,
                37319: 33333,
                37320: 26965,
                37321: 38464,
                37322: 39364,
                37323: 39464,
                37324: 20307,
                37325: 22534,
                37326: 23550,
                37327: 32784,
                37328: 23729,
                37329: 24111,
                37330: 24453,
                37331: 24608,
                37332: 24907,
                37333: 25140,
                37334: 26367,
                37335: 27888,
                37336: 28382,
                37337: 32974,
                37338: 33151,
                37339: 33492,
                37340: 34955,
                37341: 36024,
                37342: 36864,
                37343: 36910,
                37344: 38538,
                37345: 40667,
                37346: 39899,
                37347: 20195,
                37348: 21488,
                37349: 22823,
                37350: 31532,
                37351: 37261,
                37352: 38988,
                37353: 40441,
                37354: 28381,
                37355: 28711,
                37356: 21331,
                37357: 21828,
                37358: 23429,
                37359: 25176,
                37360: 25246,
                37361: 25299,
                37362: 27810,
                37363: 28655,
                37364: 29730,
                37365: 35351,
                37366: 37944,
                37367: 28609,
                37368: 35582,
                37369: 33592,
                37370: 20967,
                37371: 34552,
                37372: 21482,
                37440: 21481,
                37441: 20294,
                37442: 36948,
                37443: 36784,
                37444: 22890,
                37445: 33073,
                37446: 24061,
                37447: 31466,
                37448: 36799,
                37449: 26842,
                37450: 35895,
                37451: 29432,
                37452: 40008,
                37453: 27197,
                37454: 35504,
                37455: 20025,
                37456: 21336,
                37457: 22022,
                37458: 22374,
                37459: 25285,
                37460: 25506,
                37461: 26086,
                37462: 27470,
                37463: 28129,
                37464: 28251,
                37465: 28845,
                37466: 30701,
                37467: 31471,
                37468: 31658,
                37469: 32187,
                37470: 32829,
                37471: 32966,
                37472: 34507,
                37473: 35477,
                37474: 37723,
                37475: 22243,
                37476: 22727,
                37477: 24382,
                37478: 26029,
                37479: 26262,
                37480: 27264,
                37481: 27573,
                37482: 30007,
                37483: 35527,
                37484: 20516,
                37485: 30693,
                37486: 22320,
                37487: 24347,
                37488: 24677,
                37489: 26234,
                37490: 27744,
                37491: 30196,
                37492: 31258,
                37493: 32622,
                37494: 33268,
                37495: 34584,
                37496: 36933,
                37497: 39347,
                37498: 31689,
                37499: 30044,
                37500: 31481,
                37501: 31569,
                37502: 33988,
                37504: 36880,
                37505: 31209,
                37506: 31378,
                37507: 33590,
                37508: 23265,
                37509: 30528,
                37510: 20013,
                37511: 20210,
                37512: 23449,
                37513: 24544,
                37514: 25277,
                37515: 26172,
                37516: 26609,
                37517: 27880,
                37518: 34411,
                37519: 34935,
                37520: 35387,
                37521: 37198,
                37522: 37619,
                37523: 39376,
                37524: 27159,
                37525: 28710,
                37526: 29482,
                37527: 33511,
                37528: 33879,
                37529: 36015,
                37530: 19969,
                37531: 20806,
                37532: 20939,
                37533: 21899,
                37534: 23541,
                37535: 24086,
                37536: 24115,
                37537: 24193,
                37538: 24340,
                37539: 24373,
                37540: 24427,
                37541: 24500,
                37542: 25074,
                37543: 25361,
                37544: 26274,
                37545: 26397,
                37546: 28526,
                37547: 29266,
                37548: 30010,
                37549: 30522,
                37550: 32884,
                37551: 33081,
                37552: 33144,
                37553: 34678,
                37554: 35519,
                37555: 35548,
                37556: 36229,
                37557: 36339,
                37558: 37530,
                37559: 38263,
                37560: 38914,
                37561: 40165,
                37562: 21189,
                37563: 25431,
                37564: 30452,
                37565: 26389,
                37566: 27784,
                37567: 29645,
                37568: 36035,
                37569: 37806,
                37570: 38515,
                37571: 27941,
                37572: 22684,
                37573: 26894,
                37574: 27084,
                37575: 36861,
                37576: 37786,
                37577: 30171,
                37578: 36890,
                37579: 22618,
                37580: 26626,
                37581: 25524,
                37582: 27131,
                37583: 20291,
                37584: 28460,
                37585: 26584,
                37586: 36795,
                37587: 34086,
                37588: 32180,
                37589: 37716,
                37590: 26943,
                37591: 28528,
                37592: 22378,
                37593: 22775,
                37594: 23340,
                37595: 32044,
                37596: 29226,
                37597: 21514,
                37598: 37347,
                37599: 40372,
                37600: 20141,
                37601: 20302,
                37602: 20572,
                37603: 20597,
                37604: 21059,
                37605: 35998,
                37606: 21576,
                37607: 22564,
                37608: 23450,
                37609: 24093,
                37610: 24213,
                37611: 24237,
                37612: 24311,
                37613: 24351,
                37614: 24716,
                37615: 25269,
                37616: 25402,
                37617: 25552,
                37618: 26799,
                37619: 27712,
                37620: 30855,
                37621: 31118,
                37622: 31243,
                37623: 32224,
                37624: 33351,
                37625: 35330,
                37626: 35558,
                37627: 36420,
                37628: 36883,
                37696: 37048,
                37697: 37165,
                37698: 37336,
                37699: 40718,
                37700: 27877,
                37701: 25688,
                37702: 25826,
                37703: 25973,
                37704: 28404,
                37705: 30340,
                37706: 31515,
                37707: 36969,
                37708: 37841,
                37709: 28346,
                37710: 21746,
                37711: 24505,
                37712: 25764,
                37713: 36685,
                37714: 36845,
                37715: 37444,
                37716: 20856,
                37717: 22635,
                37718: 22825,
                37719: 23637,
                37720: 24215,
                37721: 28155,
                37722: 32399,
                37723: 29980,
                37724: 36028,
                37725: 36578,
                37726: 39003,
                37727: 28857,
                37728: 20253,
                37729: 27583,
                37730: 28593,
                37731: 3e4,
                37732: 38651,
                37733: 20814,
                37734: 21520,
                37735: 22581,
                37736: 22615,
                37737: 22956,
                37738: 23648,
                37739: 24466,
                37740: 26007,
                37741: 26460,
                37742: 28193,
                37743: 30331,
                37744: 33759,
                37745: 36077,
                37746: 36884,
                37747: 37117,
                37748: 37709,
                37749: 30757,
                37750: 30778,
                37751: 21162,
                37752: 24230,
                37753: 22303,
                37754: 22900,
                37755: 24594,
                37756: 20498,
                37757: 20826,
                37758: 20908,
                37760: 20941,
                37761: 20992,
                37762: 21776,
                37763: 22612,
                37764: 22616,
                37765: 22871,
                37766: 23445,
                37767: 23798,
                37768: 23947,
                37769: 24764,
                37770: 25237,
                37771: 25645,
                37772: 26481,
                37773: 26691,
                37774: 26812,
                37775: 26847,
                37776: 30423,
                37777: 28120,
                37778: 28271,
                37779: 28059,
                37780: 28783,
                37781: 29128,
                37782: 24403,
                37783: 30168,
                37784: 31095,
                37785: 31561,
                37786: 31572,
                37787: 31570,
                37788: 31958,
                37789: 32113,
                37790: 21040,
                37791: 33891,
                37792: 34153,
                37793: 34276,
                37794: 35342,
                37795: 35588,
                37796: 35910,
                37797: 36367,
                37798: 36867,
                37799: 36879,
                37800: 37913,
                37801: 38518,
                37802: 38957,
                37803: 39472,
                37804: 38360,
                37805: 20685,
                37806: 21205,
                37807: 21516,
                37808: 22530,
                37809: 23566,
                37810: 24999,
                37811: 25758,
                37812: 27934,
                37813: 30643,
                37814: 31461,
                37815: 33012,
                37816: 33796,
                37817: 36947,
                37818: 37509,
                37819: 23776,
                37820: 40199,
                37821: 21311,
                37822: 24471,
                37823: 24499,
                37824: 28060,
                37825: 29305,
                37826: 30563,
                37827: 31167,
                37828: 31716,
                37829: 27602,
                37830: 29420,
                37831: 35501,
                37832: 26627,
                37833: 27233,
                37834: 20984,
                37835: 31361,
                37836: 26932,
                37837: 23626,
                37838: 40182,
                37839: 33515,
                37840: 23493,
                37841: 37193,
                37842: 28702,
                37843: 22136,
                37844: 23663,
                37845: 24775,
                37846: 25958,
                37847: 27788,
                37848: 35930,
                37849: 36929,
                37850: 38931,
                37851: 21585,
                37852: 26311,
                37853: 37389,
                37854: 22856,
                37855: 37027,
                37856: 20869,
                37857: 20045,
                37858: 20970,
                37859: 34201,
                37860: 35598,
                37861: 28760,
                37862: 25466,
                37863: 37707,
                37864: 26978,
                37865: 39348,
                37866: 32260,
                37867: 30071,
                37868: 21335,
                37869: 26976,
                37870: 36575,
                37871: 38627,
                37872: 27741,
                37873: 20108,
                37874: 23612,
                37875: 24336,
                37876: 36841,
                37877: 21250,
                37878: 36049,
                37879: 32905,
                37880: 34425,
                37881: 24319,
                37882: 26085,
                37883: 20083,
                37884: 20837,
                37952: 22914,
                37953: 23615,
                37954: 38894,
                37955: 20219,
                37956: 22922,
                37957: 24525,
                37958: 35469,
                37959: 28641,
                37960: 31152,
                37961: 31074,
                37962: 23527,
                37963: 33905,
                37964: 29483,
                37965: 29105,
                37966: 24180,
                37967: 24565,
                37968: 25467,
                37969: 25754,
                37970: 29123,
                37971: 31896,
                37972: 20035,
                37973: 24316,
                37974: 20043,
                37975: 22492,
                37976: 22178,
                37977: 24745,
                37978: 28611,
                37979: 32013,
                37980: 33021,
                37981: 33075,
                37982: 33215,
                37983: 36786,
                37984: 35223,
                37985: 34468,
                37986: 24052,
                37987: 25226,
                37988: 25773,
                37989: 35207,
                37990: 26487,
                37991: 27874,
                37992: 27966,
                37993: 29750,
                37994: 30772,
                37995: 23110,
                37996: 32629,
                37997: 33453,
                37998: 39340,
                37999: 20467,
                38e3: 24259,
                38001: 25309,
                38002: 25490,
                38003: 25943,
                38004: 26479,
                38005: 30403,
                38006: 29260,
                38007: 32972,
                38008: 32954,
                38009: 36649,
                38010: 37197,
                38011: 20493,
                38012: 22521,
                38013: 23186,
                38014: 26757,
                38016: 26995,
                38017: 29028,
                38018: 29437,
                38019: 36023,
                38020: 22770,
                38021: 36064,
                38022: 38506,
                38023: 36889,
                38024: 34687,
                38025: 31204,
                38026: 30695,
                38027: 33833,
                38028: 20271,
                38029: 21093,
                38030: 21338,
                38031: 25293,
                38032: 26575,
                38033: 27850,
                38034: 30333,
                38035: 31636,
                38036: 31893,
                38037: 33334,
                38038: 34180,
                38039: 36843,
                38040: 26333,
                38041: 28448,
                38042: 29190,
                38043: 32283,
                38044: 33707,
                38045: 39361,
                38046: 40614,
                38047: 20989,
                38048: 31665,
                38049: 30834,
                38050: 31672,
                38051: 32903,
                38052: 31560,
                38053: 27368,
                38054: 24161,
                38055: 32908,
                38056: 30033,
                38057: 30048,
                38058: 20843,
                38059: 37474,
                38060: 28300,
                38061: 30330,
                38062: 37271,
                38063: 39658,
                38064: 20240,
                38065: 32624,
                38066: 25244,
                38067: 31567,
                38068: 38309,
                38069: 40169,
                38070: 22138,
                38071: 22617,
                38072: 34532,
                38073: 38588,
                38074: 20276,
                38075: 21028,
                38076: 21322,
                38077: 21453,
                38078: 21467,
                38079: 24070,
                38080: 25644,
                38081: 26001,
                38082: 26495,
                38083: 27710,
                38084: 27726,
                38085: 29256,
                38086: 29359,
                38087: 29677,
                38088: 30036,
                38089: 32321,
                38090: 33324,
                38091: 34281,
                38092: 36009,
                38093: 31684,
                38094: 37318,
                38095: 29033,
                38096: 38930,
                38097: 39151,
                38098: 25405,
                38099: 26217,
                38100: 30058,
                38101: 30436,
                38102: 30928,
                38103: 34115,
                38104: 34542,
                38105: 21290,
                38106: 21329,
                38107: 21542,
                38108: 22915,
                38109: 24199,
                38110: 24444,
                38111: 24754,
                38112: 25161,
                38113: 25209,
                38114: 25259,
                38115: 26e3,
                38116: 27604,
                38117: 27852,
                38118: 30130,
                38119: 30382,
                38120: 30865,
                38121: 31192,
                38122: 32203,
                38123: 32631,
                38124: 32933,
                38125: 34987,
                38126: 35513,
                38127: 36027,
                38128: 36991,
                38129: 38750,
                38130: 39131,
                38131: 27147,
                38132: 31800,
                38133: 20633,
                38134: 23614,
                38135: 24494,
                38136: 26503,
                38137: 27608,
                38138: 29749,
                38139: 30473,
                38140: 32654,
                38208: 40763,
                38209: 26570,
                38210: 31255,
                38211: 21305,
                38212: 30091,
                38213: 39661,
                38214: 24422,
                38215: 33181,
                38216: 33777,
                38217: 32920,
                38218: 24380,
                38219: 24517,
                38220: 30050,
                38221: 31558,
                38222: 36924,
                38223: 26727,
                38224: 23019,
                38225: 23195,
                38226: 32016,
                38227: 30334,
                38228: 35628,
                38229: 20469,
                38230: 24426,
                38231: 27161,
                38232: 27703,
                38233: 28418,
                38234: 29922,
                38235: 31080,
                38236: 34920,
                38237: 35413,
                38238: 35961,
                38239: 24287,
                38240: 25551,
                38241: 30149,
                38242: 31186,
                38243: 33495,
                38244: 37672,
                38245: 37618,
                38246: 33948,
                38247: 34541,
                38248: 39981,
                38249: 21697,
                38250: 24428,
                38251: 25996,
                38252: 27996,
                38253: 28693,
                38254: 36007,
                38255: 36051,
                38256: 38971,
                38257: 25935,
                38258: 29942,
                38259: 19981,
                38260: 20184,
                38261: 22496,
                38262: 22827,
                38263: 23142,
                38264: 23500,
                38265: 20904,
                38266: 24067,
                38267: 24220,
                38268: 24598,
                38269: 25206,
                38270: 25975,
                38272: 26023,
                38273: 26222,
                38274: 28014,
                38275: 29238,
                38276: 31526,
                38277: 33104,
                38278: 33178,
                38279: 33433,
                38280: 35676,
                38281: 36e3,
                38282: 36070,
                38283: 36212,
                38284: 38428,
                38285: 38468,
                38286: 20398,
                38287: 25771,
                38288: 27494,
                38289: 33310,
                38290: 33889,
                38291: 34154,
                38292: 37096,
                38293: 23553,
                38294: 26963,
                38295: 39080,
                38296: 33914,
                38297: 34135,
                38298: 20239,
                38299: 21103,
                38300: 24489,
                38301: 24133,
                38302: 26381,
                38303: 31119,
                38304: 33145,
                38305: 35079,
                38306: 35206,
                38307: 28149,
                38308: 24343,
                38309: 25173,
                38310: 27832,
                38311: 20175,
                38312: 29289,
                38313: 39826,
                38314: 20998,
                38315: 21563,
                38316: 22132,
                38317: 22707,
                38318: 24996,
                38319: 25198,
                38320: 28954,
                38321: 22894,
                38322: 31881,
                38323: 31966,
                38324: 32027,
                38325: 38640,
                38326: 25991,
                38327: 32862,
                38328: 19993,
                38329: 20341,
                38330: 20853,
                38331: 22592,
                38332: 24163,
                38333: 24179,
                38334: 24330,
                38335: 26564,
                38336: 20006,
                38337: 34109,
                38338: 38281,
                38339: 38491,
                38340: 31859,
                38341: 38913,
                38342: 20731,
                38343: 22721,
                38344: 30294,
                38345: 30887,
                38346: 21029,
                38347: 30629,
                38348: 34065,
                38349: 31622,
                38350: 20559,
                38351: 22793,
                38352: 29255,
                38353: 31687,
                38354: 32232,
                38355: 36794,
                38356: 36820,
                38357: 36941,
                38358: 20415,
                38359: 21193,
                38360: 23081,
                38361: 24321,
                38362: 38829,
                38363: 20445,
                38364: 33303,
                38365: 37610,
                38366: 22275,
                38367: 25429,
                38368: 27497,
                38369: 29995,
                38370: 35036,
                38371: 36628,
                38372: 31298,
                38373: 21215,
                38374: 22675,
                38375: 24917,
                38376: 25098,
                38377: 26286,
                38378: 27597,
                38379: 31807,
                38380: 33769,
                38381: 20515,
                38382: 20472,
                38383: 21253,
                38384: 21574,
                38385: 22577,
                38386: 22857,
                38387: 23453,
                38388: 23792,
                38389: 23791,
                38390: 23849,
                38391: 24214,
                38392: 25265,
                38393: 25447,
                38394: 25918,
                38395: 26041,
                38396: 26379,
                38464: 27861,
                38465: 27873,
                38466: 28921,
                38467: 30770,
                38468: 32299,
                38469: 32990,
                38470: 33459,
                38471: 33804,
                38472: 34028,
                38473: 34562,
                38474: 35090,
                38475: 35370,
                38476: 35914,
                38477: 37030,
                38478: 37586,
                38479: 39165,
                38480: 40179,
                38481: 40300,
                38482: 20047,
                38483: 20129,
                38484: 20621,
                38485: 21078,
                38486: 22346,
                38487: 22952,
                38488: 24125,
                38489: 24536,
                38490: 24537,
                38491: 25151,
                38492: 26292,
                38493: 26395,
                38494: 26576,
                38495: 26834,
                38496: 20882,
                38497: 32033,
                38498: 32938,
                38499: 33192,
                38500: 35584,
                38501: 35980,
                38502: 36031,
                38503: 37502,
                38504: 38450,
                38505: 21536,
                38506: 38956,
                38507: 21271,
                38508: 20693,
                38509: 21340,
                38510: 22696,
                38511: 25778,
                38512: 26420,
                38513: 29287,
                38514: 30566,
                38515: 31302,
                38516: 37350,
                38517: 21187,
                38518: 27809,
                38519: 27526,
                38520: 22528,
                38521: 24140,
                38522: 22868,
                38523: 26412,
                38524: 32763,
                38525: 20961,
                38526: 30406,
                38528: 25705,
                38529: 30952,
                38530: 39764,
                38531: 40635,
                38532: 22475,
                38533: 22969,
                38534: 26151,
                38535: 26522,
                38536: 27598,
                38537: 21737,
                38538: 27097,
                38539: 24149,
                38540: 33180,
                38541: 26517,
                38542: 39850,
                38543: 26622,
                38544: 40018,
                38545: 26717,
                38546: 20134,
                38547: 20451,
                38548: 21448,
                38549: 25273,
                38550: 26411,
                38551: 27819,
                38552: 36804,
                38553: 20397,
                38554: 32365,
                38555: 40639,
                38556: 19975,
                38557: 24930,
                38558: 28288,
                38559: 28459,
                38560: 34067,
                38561: 21619,
                38562: 26410,
                38563: 39749,
                38564: 24051,
                38565: 31637,
                38566: 23724,
                38567: 23494,
                38568: 34588,
                38569: 28234,
                38570: 34001,
                38571: 31252,
                38572: 33032,
                38573: 22937,
                38574: 31885,
                38575: 27665,
                38576: 30496,
                38577: 21209,
                38578: 22818,
                38579: 28961,
                38580: 29279,
                38581: 30683,
                38582: 38695,
                38583: 40289,
                38584: 26891,
                38585: 23167,
                38586: 23064,
                38587: 20901,
                38588: 21517,
                38589: 21629,
                38590: 26126,
                38591: 30431,
                38592: 36855,
                38593: 37528,
                38594: 40180,
                38595: 23018,
                38596: 29277,
                38597: 28357,
                38598: 20813,
                38599: 26825,
                38600: 32191,
                38601: 32236,
                38602: 38754,
                38603: 40634,
                38604: 25720,
                38605: 27169,
                38606: 33538,
                38607: 22916,
                38608: 23391,
                38609: 27611,
                38610: 29467,
                38611: 30450,
                38612: 32178,
                38613: 32791,
                38614: 33945,
                38615: 20786,
                38616: 26408,
                38617: 40665,
                38618: 30446,
                38619: 26466,
                38620: 21247,
                38621: 39173,
                38622: 23588,
                38623: 25147,
                38624: 31870,
                38625: 36016,
                38626: 21839,
                38627: 24758,
                38628: 32011,
                38629: 38272,
                38630: 21249,
                38631: 20063,
                38632: 20918,
                38633: 22812,
                38634: 29242,
                38635: 32822,
                38636: 37326,
                38637: 24357,
                38638: 30690,
                38639: 21380,
                38640: 24441,
                38641: 32004,
                38642: 34220,
                38643: 35379,
                38644: 36493,
                38645: 38742,
                38646: 26611,
                38647: 34222,
                38648: 37971,
                38649: 24841,
                38650: 24840,
                38651: 27833,
                38652: 30290,
                38720: 35565,
                38721: 36664,
                38722: 21807,
                38723: 20305,
                38724: 20778,
                38725: 21191,
                38726: 21451,
                38727: 23461,
                38728: 24189,
                38729: 24736,
                38730: 24962,
                38731: 25558,
                38732: 26377,
                38733: 26586,
                38734: 28263,
                38735: 28044,
                38736: 29494,
                38737: 29495,
                38738: 30001,
                38739: 31056,
                38740: 35029,
                38741: 35480,
                38742: 36938,
                38743: 37009,
                38744: 37109,
                38745: 38596,
                38746: 34701,
                38747: 22805,
                38748: 20104,
                38749: 20313,
                38750: 19982,
                38751: 35465,
                38752: 36671,
                38753: 38928,
                38754: 20653,
                38755: 24188,
                38756: 22934,
                38757: 23481,
                38758: 24248,
                38759: 25562,
                38760: 25594,
                38761: 25793,
                38762: 26332,
                38763: 26954,
                38764: 27096,
                38765: 27915,
                38766: 28342,
                38767: 29076,
                38768: 29992,
                38769: 31407,
                38770: 32650,
                38771: 32768,
                38772: 33865,
                38773: 33993,
                38774: 35201,
                38775: 35617,
                38776: 36362,
                38777: 36965,
                38778: 38525,
                38779: 39178,
                38780: 24958,
                38781: 25233,
                38782: 27442,
                38784: 27779,
                38785: 28020,
                38786: 32716,
                38787: 32764,
                38788: 28096,
                38789: 32645,
                38790: 34746,
                38791: 35064,
                38792: 26469,
                38793: 33713,
                38794: 38972,
                38795: 38647,
                38796: 27931,
                38797: 32097,
                38798: 33853,
                38799: 37226,
                38800: 20081,
                38801: 21365,
                38802: 23888,
                38803: 27396,
                38804: 28651,
                38805: 34253,
                38806: 34349,
                38807: 35239,
                38808: 21033,
                38809: 21519,
                38810: 23653,
                38811: 26446,
                38812: 26792,
                38813: 29702,
                38814: 29827,
                38815: 30178,
                38816: 35023,
                38817: 35041,
                38818: 37324,
                38819: 38626,
                38820: 38520,
                38821: 24459,
                38822: 29575,
                38823: 31435,
                38824: 33870,
                38825: 25504,
                38826: 30053,
                38827: 21129,
                38828: 27969,
                38829: 28316,
                38830: 29705,
                38831: 30041,
                38832: 30827,
                38833: 31890,
                38834: 38534,
                38835: 31452,
                38836: 40845,
                38837: 20406,
                38838: 24942,
                38839: 26053,
                38840: 34396,
                38841: 20102,
                38842: 20142,
                38843: 20698,
                38844: 20001,
                38845: 20940,
                38846: 23534,
                38847: 26009,
                38848: 26753,
                38849: 28092,
                38850: 29471,
                38851: 30274,
                38852: 30637,
                38853: 31260,
                38854: 31975,
                38855: 33391,
                38856: 35538,
                38857: 36988,
                38858: 37327,
                38859: 38517,
                38860: 38936,
                38861: 21147,
                38862: 32209,
                38863: 20523,
                38864: 21400,
                38865: 26519,
                38866: 28107,
                38867: 29136,
                38868: 29747,
                38869: 33256,
                38870: 36650,
                38871: 38563,
                38872: 40023,
                38873: 40607,
                38874: 29792,
                38875: 22593,
                38876: 28057,
                38877: 32047,
                38878: 39006,
                38879: 20196,
                38880: 20278,
                38881: 20363,
                38882: 20919,
                38883: 21169,
                38884: 23994,
                38885: 24604,
                38886: 29618,
                38887: 31036,
                38888: 33491,
                38889: 37428,
                38890: 38583,
                38891: 38646,
                38892: 38666,
                38893: 40599,
                38894: 40802,
                38895: 26278,
                38896: 27508,
                38897: 21015,
                38898: 21155,
                38899: 28872,
                38900: 35010,
                38901: 24265,
                38902: 24651,
                38903: 24976,
                38904: 28451,
                38905: 29001,
                38906: 31806,
                38907: 32244,
                38908: 32879,
                38976: 34030,
                38977: 36899,
                38978: 37676,
                38979: 21570,
                38980: 39791,
                38981: 27347,
                38982: 28809,
                38983: 36034,
                38984: 36335,
                38985: 38706,
                38986: 21172,
                38987: 23105,
                38988: 24266,
                38989: 24324,
                38990: 26391,
                38991: 27004,
                38992: 27028,
                38993: 28010,
                38994: 28431,
                38995: 29282,
                38996: 29436,
                38997: 31725,
                38998: 32769,
                38999: 32894,
                39e3: 34635,
                39001: 37070,
                39002: 20845,
                39003: 40595,
                39004: 31108,
                39005: 32907,
                39006: 37682,
                39007: 35542,
                39008: 20525,
                39009: 21644,
                39010: 35441,
                39011: 27498,
                39012: 36036,
                39013: 33031,
                39014: 24785,
                39015: 26528,
                39016: 40434,
                39017: 20121,
                39018: 20120,
                39019: 39952,
                39020: 35435,
                39021: 34241,
                39022: 34152,
                39023: 26880,
                39024: 28286,
                39025: 30871,
                39026: 33109,
                39071: 24332,
                39072: 19984,
                39073: 19989,
                39074: 20010,
                39075: 20017,
                39076: 20022,
                39077: 20028,
                39078: 20031,
                39079: 20034,
                39080: 20054,
                39081: 20056,
                39082: 20098,
                39083: 20101,
                39084: 35947,
                39085: 20106,
                39086: 33298,
                39087: 24333,
                39088: 20110,
                39089: 20126,
                39090: 20127,
                39091: 20128,
                39092: 20130,
                39093: 20144,
                39094: 20147,
                39095: 20150,
                39096: 20174,
                39097: 20173,
                39098: 20164,
                39099: 20166,
                39100: 20162,
                39101: 20183,
                39102: 20190,
                39103: 20205,
                39104: 20191,
                39105: 20215,
                39106: 20233,
                39107: 20314,
                39108: 20272,
                39109: 20315,
                39110: 20317,
                39111: 20311,
                39112: 20295,
                39113: 20342,
                39114: 20360,
                39115: 20367,
                39116: 20376,
                39117: 20347,
                39118: 20329,
                39119: 20336,
                39120: 20369,
                39121: 20335,
                39122: 20358,
                39123: 20374,
                39124: 20760,
                39125: 20436,
                39126: 20447,
                39127: 20430,
                39128: 20440,
                39129: 20443,
                39130: 20433,
                39131: 20442,
                39132: 20432,
                39133: 20452,
                39134: 20453,
                39135: 20506,
                39136: 20520,
                39137: 20500,
                39138: 20522,
                39139: 20517,
                39140: 20485,
                39141: 20252,
                39142: 20470,
                39143: 20513,
                39144: 20521,
                39145: 20524,
                39146: 20478,
                39147: 20463,
                39148: 20497,
                39149: 20486,
                39150: 20547,
                39151: 20551,
                39152: 26371,
                39153: 20565,
                39154: 20560,
                39155: 20552,
                39156: 20570,
                39157: 20566,
                39158: 20588,
                39159: 20600,
                39160: 20608,
                39161: 20634,
                39162: 20613,
                39163: 20660,
                39164: 20658,
                39232: 20681,
                39233: 20682,
                39234: 20659,
                39235: 20674,
                39236: 20694,
                39237: 20702,
                39238: 20709,
                39239: 20717,
                39240: 20707,
                39241: 20718,
                39242: 20729,
                39243: 20725,
                39244: 20745,
                39245: 20737,
                39246: 20738,
                39247: 20758,
                39248: 20757,
                39249: 20756,
                39250: 20762,
                39251: 20769,
                39252: 20794,
                39253: 20791,
                39254: 20796,
                39255: 20795,
                39256: 20799,
                39257: 20800,
                39258: 20818,
                39259: 20812,
                39260: 20820,
                39261: 20834,
                39262: 31480,
                39263: 20841,
                39264: 20842,
                39265: 20846,
                39266: 20864,
                39267: 20866,
                39268: 22232,
                39269: 20876,
                39270: 20873,
                39271: 20879,
                39272: 20881,
                39273: 20883,
                39274: 20885,
                39275: 20886,
                39276: 20900,
                39277: 20902,
                39278: 20898,
                39279: 20905,
                39280: 20906,
                39281: 20907,
                39282: 20915,
                39283: 20913,
                39284: 20914,
                39285: 20912,
                39286: 20917,
                39287: 20925,
                39288: 20933,
                39289: 20937,
                39290: 20955,
                39291: 20960,
                39292: 34389,
                39293: 20969,
                39294: 20973,
                39296: 20976,
                39297: 20981,
                39298: 20990,
                39299: 20996,
                39300: 21003,
                39301: 21012,
                39302: 21006,
                39303: 21031,
                39304: 21034,
                39305: 21038,
                39306: 21043,
                39307: 21049,
                39308: 21071,
                39309: 21060,
                39310: 21067,
                39311: 21068,
                39312: 21086,
                39313: 21076,
                39314: 21098,
                39315: 21108,
                39316: 21097,
                39317: 21107,
                39318: 21119,
                39319: 21117,
                39320: 21133,
                39321: 21140,
                39322: 21138,
                39323: 21105,
                39324: 21128,
                39325: 21137,
                39326: 36776,
                39327: 36775,
                39328: 21164,
                39329: 21165,
                39330: 21180,
                39331: 21173,
                39332: 21185,
                39333: 21197,
                39334: 21207,
                39335: 21214,
                39336: 21219,
                39337: 21222,
                39338: 39149,
                39339: 21216,
                39340: 21235,
                39341: 21237,
                39342: 21240,
                39343: 21241,
                39344: 21254,
                39345: 21256,
                39346: 30008,
                39347: 21261,
                39348: 21264,
                39349: 21263,
                39350: 21269,
                39351: 21274,
                39352: 21283,
                39353: 21295,
                39354: 21297,
                39355: 21299,
                39356: 21304,
                39357: 21312,
                39358: 21318,
                39359: 21317,
                39360: 19991,
                39361: 21321,
                39362: 21325,
                39363: 20950,
                39364: 21342,
                39365: 21353,
                39366: 21358,
                39367: 22808,
                39368: 21371,
                39369: 21367,
                39370: 21378,
                39371: 21398,
                39372: 21408,
                39373: 21414,
                39374: 21413,
                39375: 21422,
                39376: 21424,
                39377: 21430,
                39378: 21443,
                39379: 31762,
                39380: 38617,
                39381: 21471,
                39382: 26364,
                39383: 29166,
                39384: 21486,
                39385: 21480,
                39386: 21485,
                39387: 21498,
                39388: 21505,
                39389: 21565,
                39390: 21568,
                39391: 21548,
                39392: 21549,
                39393: 21564,
                39394: 21550,
                39395: 21558,
                39396: 21545,
                39397: 21533,
                39398: 21582,
                39399: 21647,
                39400: 21621,
                39401: 21646,
                39402: 21599,
                39403: 21617,
                39404: 21623,
                39405: 21616,
                39406: 21650,
                39407: 21627,
                39408: 21632,
                39409: 21622,
                39410: 21636,
                39411: 21648,
                39412: 21638,
                39413: 21703,
                39414: 21666,
                39415: 21688,
                39416: 21669,
                39417: 21676,
                39418: 21700,
                39419: 21704,
                39420: 21672,
                39488: 21675,
                39489: 21698,
                39490: 21668,
                39491: 21694,
                39492: 21692,
                39493: 21720,
                39494: 21733,
                39495: 21734,
                39496: 21775,
                39497: 21780,
                39498: 21757,
                39499: 21742,
                39500: 21741,
                39501: 21754,
                39502: 21730,
                39503: 21817,
                39504: 21824,
                39505: 21859,
                39506: 21836,
                39507: 21806,
                39508: 21852,
                39509: 21829,
                39510: 21846,
                39511: 21847,
                39512: 21816,
                39513: 21811,
                39514: 21853,
                39515: 21913,
                39516: 21888,
                39517: 21679,
                39518: 21898,
                39519: 21919,
                39520: 21883,
                39521: 21886,
                39522: 21912,
                39523: 21918,
                39524: 21934,
                39525: 21884,
                39526: 21891,
                39527: 21929,
                39528: 21895,
                39529: 21928,
                39530: 21978,
                39531: 21957,
                39532: 21983,
                39533: 21956,
                39534: 21980,
                39535: 21988,
                39536: 21972,
                39537: 22036,
                39538: 22007,
                39539: 22038,
                39540: 22014,
                39541: 22013,
                39542: 22043,
                39543: 22009,
                39544: 22094,
                39545: 22096,
                39546: 29151,
                39547: 22068,
                39548: 22070,
                39549: 22066,
                39550: 22072,
                39552: 22123,
                39553: 22116,
                39554: 22063,
                39555: 22124,
                39556: 22122,
                39557: 22150,
                39558: 22144,
                39559: 22154,
                39560: 22176,
                39561: 22164,
                39562: 22159,
                39563: 22181,
                39564: 22190,
                39565: 22198,
                39566: 22196,
                39567: 22210,
                39568: 22204,
                39569: 22209,
                39570: 22211,
                39571: 22208,
                39572: 22216,
                39573: 22222,
                39574: 22225,
                39575: 22227,
                39576: 22231,
                39577: 22254,
                39578: 22265,
                39579: 22272,
                39580: 22271,
                39581: 22276,
                39582: 22281,
                39583: 22280,
                39584: 22283,
                39585: 22285,
                39586: 22291,
                39587: 22296,
                39588: 22294,
                39589: 21959,
                39590: 22300,
                39591: 22310,
                39592: 22327,
                39593: 22328,
                39594: 22350,
                39595: 22331,
                39596: 22336,
                39597: 22351,
                39598: 22377,
                39599: 22464,
                39600: 22408,
                39601: 22369,
                39602: 22399,
                39603: 22409,
                39604: 22419,
                39605: 22432,
                39606: 22451,
                39607: 22436,
                39608: 22442,
                39609: 22448,
                39610: 22467,
                39611: 22470,
                39612: 22484,
                39613: 22482,
                39614: 22483,
                39615: 22538,
                39616: 22486,
                39617: 22499,
                39618: 22539,
                39619: 22553,
                39620: 22557,
                39621: 22642,
                39622: 22561,
                39623: 22626,
                39624: 22603,
                39625: 22640,
                39626: 27584,
                39627: 22610,
                39628: 22589,
                39629: 22649,
                39630: 22661,
                39631: 22713,
                39632: 22687,
                39633: 22699,
                39634: 22714,
                39635: 22750,
                39636: 22715,
                39637: 22712,
                39638: 22702,
                39639: 22725,
                39640: 22739,
                39641: 22737,
                39642: 22743,
                39643: 22745,
                39644: 22744,
                39645: 22757,
                39646: 22748,
                39647: 22756,
                39648: 22751,
                39649: 22767,
                39650: 22778,
                39651: 22777,
                39652: 22779,
                39653: 22780,
                39654: 22781,
                39655: 22786,
                39656: 22794,
                39657: 22800,
                39658: 22811,
                39659: 26790,
                39660: 22821,
                39661: 22828,
                39662: 22829,
                39663: 22834,
                39664: 22840,
                39665: 22846,
                39666: 31442,
                39667: 22869,
                39668: 22864,
                39669: 22862,
                39670: 22874,
                39671: 22872,
                39672: 22882,
                39673: 22880,
                39674: 22887,
                39675: 22892,
                39676: 22889,
                39744: 22904,
                39745: 22913,
                39746: 22941,
                39747: 20318,
                39748: 20395,
                39749: 22947,
                39750: 22962,
                39751: 22982,
                39752: 23016,
                39753: 23004,
                39754: 22925,
                39755: 23001,
                39756: 23002,
                39757: 23077,
                39758: 23071,
                39759: 23057,
                39760: 23068,
                39761: 23049,
                39762: 23066,
                39763: 23104,
                39764: 23148,
                39765: 23113,
                39766: 23093,
                39767: 23094,
                39768: 23138,
                39769: 23146,
                39770: 23194,
                39771: 23228,
                39772: 23230,
                39773: 23243,
                39774: 23234,
                39775: 23229,
                39776: 23267,
                39777: 23255,
                39778: 23270,
                39779: 23273,
                39780: 23254,
                39781: 23290,
                39782: 23291,
                39783: 23308,
                39784: 23307,
                39785: 23318,
                39786: 23346,
                39787: 23248,
                39788: 23338,
                39789: 23350,
                39790: 23358,
                39791: 23363,
                39792: 23365,
                39793: 23360,
                39794: 23377,
                39795: 23381,
                39796: 23386,
                39797: 23387,
                39798: 23397,
                39799: 23401,
                39800: 23408,
                39801: 23411,
                39802: 23413,
                39803: 23416,
                39804: 25992,
                39805: 23418,
                39806: 23424,
                39808: 23427,
                39809: 23462,
                39810: 23480,
                39811: 23491,
                39812: 23495,
                39813: 23497,
                39814: 23508,
                39815: 23504,
                39816: 23524,
                39817: 23526,
                39818: 23522,
                39819: 23518,
                39820: 23525,
                39821: 23531,
                39822: 23536,
                39823: 23542,
                39824: 23539,
                39825: 23557,
                39826: 23559,
                39827: 23560,
                39828: 23565,
                39829: 23571,
                39830: 23584,
                39831: 23586,
                39832: 23592,
                39833: 23608,
                39834: 23609,
                39835: 23617,
                39836: 23622,
                39837: 23630,
                39838: 23635,
                39839: 23632,
                39840: 23631,
                39841: 23409,
                39842: 23660,
                39843: 23662,
                39844: 20066,
                39845: 23670,
                39846: 23673,
                39847: 23692,
                39848: 23697,
                39849: 23700,
                39850: 22939,
                39851: 23723,
                39852: 23739,
                39853: 23734,
                39854: 23740,
                39855: 23735,
                39856: 23749,
                39857: 23742,
                39858: 23751,
                39859: 23769,
                39860: 23785,
                39861: 23805,
                39862: 23802,
                39863: 23789,
                39864: 23948,
                39865: 23786,
                39866: 23819,
                39867: 23829,
                39868: 23831,
                39869: 23900,
                39870: 23839,
                39871: 23835,
                39872: 23825,
                39873: 23828,
                39874: 23842,
                39875: 23834,
                39876: 23833,
                39877: 23832,
                39878: 23884,
                39879: 23890,
                39880: 23886,
                39881: 23883,
                39882: 23916,
                39883: 23923,
                39884: 23926,
                39885: 23943,
                39886: 23940,
                39887: 23938,
                39888: 23970,
                39889: 23965,
                39890: 23980,
                39891: 23982,
                39892: 23997,
                39893: 23952,
                39894: 23991,
                39895: 23996,
                39896: 24009,
                39897: 24013,
                39898: 24019,
                39899: 24018,
                39900: 24022,
                39901: 24027,
                39902: 24043,
                39903: 24050,
                39904: 24053,
                39905: 24075,
                39906: 24090,
                39907: 24089,
                39908: 24081,
                39909: 24091,
                39910: 24118,
                39911: 24119,
                39912: 24132,
                39913: 24131,
                39914: 24128,
                39915: 24142,
                39916: 24151,
                39917: 24148,
                39918: 24159,
                39919: 24162,
                39920: 24164,
                39921: 24135,
                39922: 24181,
                39923: 24182,
                39924: 24186,
                39925: 40636,
                39926: 24191,
                39927: 24224,
                39928: 24257,
                39929: 24258,
                39930: 24264,
                39931: 24272,
                39932: 24271,
                4e4: 24278,
                40001: 24291,
                40002: 24285,
                40003: 24282,
                40004: 24283,
                40005: 24290,
                40006: 24289,
                40007: 24296,
                40008: 24297,
                40009: 24300,
                40010: 24305,
                40011: 24307,
                40012: 24304,
                40013: 24308,
                40014: 24312,
                40015: 24318,
                40016: 24323,
                40017: 24329,
                40018: 24413,
                40019: 24412,
                40020: 24331,
                40021: 24337,
                40022: 24342,
                40023: 24361,
                40024: 24365,
                40025: 24376,
                40026: 24385,
                40027: 24392,
                40028: 24396,
                40029: 24398,
                40030: 24367,
                40031: 24401,
                40032: 24406,
                40033: 24407,
                40034: 24409,
                40035: 24417,
                40036: 24429,
                40037: 24435,
                40038: 24439,
                40039: 24451,
                40040: 24450,
                40041: 24447,
                40042: 24458,
                40043: 24456,
                40044: 24465,
                40045: 24455,
                40046: 24478,
                40047: 24473,
                40048: 24472,
                40049: 24480,
                40050: 24488,
                40051: 24493,
                40052: 24508,
                40053: 24534,
                40054: 24571,
                40055: 24548,
                40056: 24568,
                40057: 24561,
                40058: 24541,
                40059: 24755,
                40060: 24575,
                40061: 24609,
                40062: 24672,
                40064: 24601,
                40065: 24592,
                40066: 24617,
                40067: 24590,
                40068: 24625,
                40069: 24603,
                40070: 24597,
                40071: 24619,
                40072: 24614,
                40073: 24591,
                40074: 24634,
                40075: 24666,
                40076: 24641,
                40077: 24682,
                40078: 24695,
                40079: 24671,
                40080: 24650,
                40081: 24646,
                40082: 24653,
                40083: 24675,
                40084: 24643,
                40085: 24676,
                40086: 24642,
                40087: 24684,
                40088: 24683,
                40089: 24665,
                40090: 24705,
                40091: 24717,
                40092: 24807,
                40093: 24707,
                40094: 24730,
                40095: 24708,
                40096: 24731,
                40097: 24726,
                40098: 24727,
                40099: 24722,
                40100: 24743,
                40101: 24715,
                40102: 24801,
                40103: 24760,
                40104: 24800,
                40105: 24787,
                40106: 24756,
                40107: 24560,
                40108: 24765,
                40109: 24774,
                40110: 24757,
                40111: 24792,
                40112: 24909,
                40113: 24853,
                40114: 24838,
                40115: 24822,
                40116: 24823,
                40117: 24832,
                40118: 24820,
                40119: 24826,
                40120: 24835,
                40121: 24865,
                40122: 24827,
                40123: 24817,
                40124: 24845,
                40125: 24846,
                40126: 24903,
                40127: 24894,
                40128: 24872,
                40129: 24871,
                40130: 24906,
                40131: 24895,
                40132: 24892,
                40133: 24876,
                40134: 24884,
                40135: 24893,
                40136: 24898,
                40137: 24900,
                40138: 24947,
                40139: 24951,
                40140: 24920,
                40141: 24921,
                40142: 24922,
                40143: 24939,
                40144: 24948,
                40145: 24943,
                40146: 24933,
                40147: 24945,
                40148: 24927,
                40149: 24925,
                40150: 24915,
                40151: 24949,
                40152: 24985,
                40153: 24982,
                40154: 24967,
                40155: 25004,
                40156: 24980,
                40157: 24986,
                40158: 24970,
                40159: 24977,
                40160: 25003,
                40161: 25006,
                40162: 25036,
                40163: 25034,
                40164: 25033,
                40165: 25079,
                40166: 25032,
                40167: 25027,
                40168: 25030,
                40169: 25018,
                40170: 25035,
                40171: 32633,
                40172: 25037,
                40173: 25062,
                40174: 25059,
                40175: 25078,
                40176: 25082,
                40177: 25076,
                40178: 25087,
                40179: 25085,
                40180: 25084,
                40181: 25086,
                40182: 25088,
                40183: 25096,
                40184: 25097,
                40185: 25101,
                40186: 25100,
                40187: 25108,
                40188: 25115,
                40256: 25118,
                40257: 25121,
                40258: 25130,
                40259: 25134,
                40260: 25136,
                40261: 25138,
                40262: 25139,
                40263: 25153,
                40264: 25166,
                40265: 25182,
                40266: 25187,
                40267: 25179,
                40268: 25184,
                40269: 25192,
                40270: 25212,
                40271: 25218,
                40272: 25225,
                40273: 25214,
                40274: 25234,
                40275: 25235,
                40276: 25238,
                40277: 25300,
                40278: 25219,
                40279: 25236,
                40280: 25303,
                40281: 25297,
                40282: 25275,
                40283: 25295,
                40284: 25343,
                40285: 25286,
                40286: 25812,
                40287: 25288,
                40288: 25308,
                40289: 25292,
                40290: 25290,
                40291: 25282,
                40292: 25287,
                40293: 25243,
                40294: 25289,
                40295: 25356,
                40296: 25326,
                40297: 25329,
                40298: 25383,
                40299: 25346,
                40300: 25352,
                40301: 25327,
                40302: 25333,
                40303: 25424,
                40304: 25406,
                40305: 25421,
                40306: 25628,
                40307: 25423,
                40308: 25494,
                40309: 25486,
                40310: 25472,
                40311: 25515,
                40312: 25462,
                40313: 25507,
                40314: 25487,
                40315: 25481,
                40316: 25503,
                40317: 25525,
                40318: 25451,
                40320: 25449,
                40321: 25534,
                40322: 25577,
                40323: 25536,
                40324: 25542,
                40325: 25571,
                40326: 25545,
                40327: 25554,
                40328: 25590,
                40329: 25540,
                40330: 25622,
                40331: 25652,
                40332: 25606,
                40333: 25619,
                40334: 25638,
                40335: 25654,
                40336: 25885,
                40337: 25623,
                40338: 25640,
                40339: 25615,
                40340: 25703,
                40341: 25711,
                40342: 25718,
                40343: 25678,
                40344: 25898,
                40345: 25749,
                40346: 25747,
                40347: 25765,
                40348: 25769,
                40349: 25736,
                40350: 25788,
                40351: 25818,
                40352: 25810,
                40353: 25797,
                40354: 25799,
                40355: 25787,
                40356: 25816,
                40357: 25794,
                40358: 25841,
                40359: 25831,
                40360: 33289,
                40361: 25824,
                40362: 25825,
                40363: 25260,
                40364: 25827,
                40365: 25839,
                40366: 25900,
                40367: 25846,
                40368: 25844,
                40369: 25842,
                40370: 25850,
                40371: 25856,
                40372: 25853,
                40373: 25880,
                40374: 25884,
                40375: 25861,
                40376: 25892,
                40377: 25891,
                40378: 25899,
                40379: 25908,
                40380: 25909,
                40381: 25911,
                40382: 25910,
                40383: 25912,
                40384: 30027,
                40385: 25928,
                40386: 25942,
                40387: 25941,
                40388: 25933,
                40389: 25944,
                40390: 25950,
                40391: 25949,
                40392: 25970,
                40393: 25976,
                40394: 25986,
                40395: 25987,
                40396: 35722,
                40397: 26011,
                40398: 26015,
                40399: 26027,
                40400: 26039,
                40401: 26051,
                40402: 26054,
                40403: 26049,
                40404: 26052,
                40405: 26060,
                40406: 26066,
                40407: 26075,
                40408: 26073,
                40409: 26080,
                40410: 26081,
                40411: 26097,
                40412: 26482,
                40413: 26122,
                40414: 26115,
                40415: 26107,
                40416: 26483,
                40417: 26165,
                40418: 26166,
                40419: 26164,
                40420: 26140,
                40421: 26191,
                40422: 26180,
                40423: 26185,
                40424: 26177,
                40425: 26206,
                40426: 26205,
                40427: 26212,
                40428: 26215,
                40429: 26216,
                40430: 26207,
                40431: 26210,
                40432: 26224,
                40433: 26243,
                40434: 26248,
                40435: 26254,
                40436: 26249,
                40437: 26244,
                40438: 26264,
                40439: 26269,
                40440: 26305,
                40441: 26297,
                40442: 26313,
                40443: 26302,
                40444: 26300,
                40512: 26308,
                40513: 26296,
                40514: 26326,
                40515: 26330,
                40516: 26336,
                40517: 26175,
                40518: 26342,
                40519: 26345,
                40520: 26352,
                40521: 26357,
                40522: 26359,
                40523: 26383,
                40524: 26390,
                40525: 26398,
                40526: 26406,
                40527: 26407,
                40528: 38712,
                40529: 26414,
                40530: 26431,
                40531: 26422,
                40532: 26433,
                40533: 26424,
                40534: 26423,
                40535: 26438,
                40536: 26462,
                40537: 26464,
                40538: 26457,
                40539: 26467,
                40540: 26468,
                40541: 26505,
                40542: 26480,
                40543: 26537,
                40544: 26492,
                40545: 26474,
                40546: 26508,
                40547: 26507,
                40548: 26534,
                40549: 26529,
                40550: 26501,
                40551: 26551,
                40552: 26607,
                40553: 26548,
                40554: 26604,
                40555: 26547,
                40556: 26601,
                40557: 26552,
                40558: 26596,
                40559: 26590,
                40560: 26589,
                40561: 26594,
                40562: 26606,
                40563: 26553,
                40564: 26574,
                40565: 26566,
                40566: 26599,
                40567: 27292,
                40568: 26654,
                40569: 26694,
                40570: 26665,
                40571: 26688,
                40572: 26701,
                40573: 26674,
                40574: 26702,
                40576: 26803,
                40577: 26667,
                40578: 26713,
                40579: 26723,
                40580: 26743,
                40581: 26751,
                40582: 26783,
                40583: 26767,
                40584: 26797,
                40585: 26772,
                40586: 26781,
                40587: 26779,
                40588: 26755,
                40589: 27310,
                40590: 26809,
                40591: 26740,
                40592: 26805,
                40593: 26784,
                40594: 26810,
                40595: 26895,
                40596: 26765,
                40597: 26750,
                40598: 26881,
                40599: 26826,
                40600: 26888,
                40601: 26840,
                40602: 26914,
                40603: 26918,
                40604: 26849,
                40605: 26892,
                40606: 26829,
                40607: 26836,
                40608: 26855,
                40609: 26837,
                40610: 26934,
                40611: 26898,
                40612: 26884,
                40613: 26839,
                40614: 26851,
                40615: 26917,
                40616: 26873,
                40617: 26848,
                40618: 26863,
                40619: 26920,
                40620: 26922,
                40621: 26906,
                40622: 26915,
                40623: 26913,
                40624: 26822,
                40625: 27001,
                40626: 26999,
                40627: 26972,
                40628: 27e3,
                40629: 26987,
                40630: 26964,
                40631: 27006,
                40632: 26990,
                40633: 26937,
                40634: 26996,
                40635: 26941,
                40636: 26969,
                40637: 26928,
                40638: 26977,
                40639: 26974,
                40640: 26973,
                40641: 27009,
                40642: 26986,
                40643: 27058,
                40644: 27054,
                40645: 27088,
                40646: 27071,
                40647: 27073,
                40648: 27091,
                40649: 27070,
                40650: 27086,
                40651: 23528,
                40652: 27082,
                40653: 27101,
                40654: 27067,
                40655: 27075,
                40656: 27047,
                40657: 27182,
                40658: 27025,
                40659: 27040,
                40660: 27036,
                40661: 27029,
                40662: 27060,
                40663: 27102,
                40664: 27112,
                40665: 27138,
                40666: 27163,
                40667: 27135,
                40668: 27402,
                40669: 27129,
                40670: 27122,
                40671: 27111,
                40672: 27141,
                40673: 27057,
                40674: 27166,
                40675: 27117,
                40676: 27156,
                40677: 27115,
                40678: 27146,
                40679: 27154,
                40680: 27329,
                40681: 27171,
                40682: 27155,
                40683: 27204,
                40684: 27148,
                40685: 27250,
                40686: 27190,
                40687: 27256,
                40688: 27207,
                40689: 27234,
                40690: 27225,
                40691: 27238,
                40692: 27208,
                40693: 27192,
                40694: 27170,
                40695: 27280,
                40696: 27277,
                40697: 27296,
                40698: 27268,
                40699: 27298,
                40700: 27299,
                40768: 27287,
                40769: 34327,
                40770: 27323,
                40771: 27331,
                40772: 27330,
                40773: 27320,
                40774: 27315,
                40775: 27308,
                40776: 27358,
                40777: 27345,
                40778: 27359,
                40779: 27306,
                40780: 27354,
                40781: 27370,
                40782: 27387,
                40783: 27397,
                40784: 34326,
                40785: 27386,
                40786: 27410,
                40787: 27414,
                40788: 39729,
                40789: 27423,
                40790: 27448,
                40791: 27447,
                40792: 30428,
                40793: 27449,
                40794: 39150,
                40795: 27463,
                40796: 27459,
                40797: 27465,
                40798: 27472,
                40799: 27481,
                40800: 27476,
                40801: 27483,
                40802: 27487,
                40803: 27489,
                40804: 27512,
                40805: 27513,
                40806: 27519,
                40807: 27520,
                40808: 27524,
                40809: 27523,
                40810: 27533,
                40811: 27544,
                40812: 27541,
                40813: 27550,
                40814: 27556,
                40815: 27562,
                40816: 27563,
                40817: 27567,
                40818: 27570,
                40819: 27569,
                40820: 27571,
                40821: 27575,
                40822: 27580,
                40823: 27590,
                40824: 27595,
                40825: 27603,
                40826: 27615,
                40827: 27628,
                40828: 27627,
                40829: 27635,
                40830: 27631,
                40832: 40638,
                40833: 27656,
                40834: 27667,
                40835: 27668,
                40836: 27675,
                40837: 27684,
                40838: 27683,
                40839: 27742,
                40840: 27733,
                40841: 27746,
                40842: 27754,
                40843: 27778,
                40844: 27789,
                40845: 27802,
                40846: 27777,
                40847: 27803,
                40848: 27774,
                40849: 27752,
                40850: 27763,
                40851: 27794,
                40852: 27792,
                40853: 27844,
                40854: 27889,
                40855: 27859,
                40856: 27837,
                40857: 27863,
                40858: 27845,
                40859: 27869,
                40860: 27822,
                40861: 27825,
                40862: 27838,
                40863: 27834,
                40864: 27867,
                40865: 27887,
                40866: 27865,
                40867: 27882,
                40868: 27935,
                40869: 34893,
                40870: 27958,
                40871: 27947,
                40872: 27965,
                40873: 27960,
                40874: 27929,
                40875: 27957,
                40876: 27955,
                40877: 27922,
                40878: 27916,
                40879: 28003,
                40880: 28051,
                40881: 28004,
                40882: 27994,
                40883: 28025,
                40884: 27993,
                40885: 28046,
                40886: 28053,
                40887: 28644,
                40888: 28037,
                40889: 28153,
                40890: 28181,
                40891: 28170,
                40892: 28085,
                40893: 28103,
                40894: 28134,
                40895: 28088,
                40896: 28102,
                40897: 28140,
                40898: 28126,
                40899: 28108,
                40900: 28136,
                40901: 28114,
                40902: 28101,
                40903: 28154,
                40904: 28121,
                40905: 28132,
                40906: 28117,
                40907: 28138,
                40908: 28142,
                40909: 28205,
                40910: 28270,
                40911: 28206,
                40912: 28185,
                40913: 28274,
                40914: 28255,
                40915: 28222,
                40916: 28195,
                40917: 28267,
                40918: 28203,
                40919: 28278,
                40920: 28237,
                40921: 28191,
                40922: 28227,
                40923: 28218,
                40924: 28238,
                40925: 28196,
                40926: 28415,
                40927: 28189,
                40928: 28216,
                40929: 28290,
                40930: 28330,
                40931: 28312,
                40932: 28361,
                40933: 28343,
                40934: 28371,
                40935: 28349,
                40936: 28335,
                40937: 28356,
                40938: 28338,
                40939: 28372,
                40940: 28373,
                40941: 28303,
                40942: 28325,
                40943: 28354,
                40944: 28319,
                40945: 28481,
                40946: 28433,
                40947: 28748,
                40948: 28396,
                40949: 28408,
                40950: 28414,
                40951: 28479,
                40952: 28402,
                40953: 28465,
                40954: 28399,
                40955: 28466,
                40956: 28364,
                161: 65377,
                162: 65378,
                163: 65379,
                164: 65380,
                165: 65381,
                166: 65382,
                167: 65383,
                168: 65384,
                169: 65385,
                170: 65386,
                171: 65387,
                172: 65388,
                173: 65389,
                174: 65390,
                175: 65391,
                176: 65392,
                177: 65393,
                178: 65394,
                179: 65395,
                180: 65396,
                181: 65397,
                182: 65398,
                183: 65399,
                184: 65400,
                185: 65401,
                186: 65402,
                187: 65403,
                188: 65404,
                189: 65405,
                190: 65406,
                191: 65407,
                192: 65408,
                193: 65409,
                194: 65410,
                195: 65411,
                196: 65412,
                197: 65413,
                198: 65414,
                199: 65415,
                200: 65416,
                201: 65417,
                202: 65418,
                203: 65419,
                204: 65420,
                205: 65421,
                206: 65422,
                207: 65423,
                208: 65424,
                209: 65425,
                210: 65426,
                211: 65427,
                212: 65428,
                213: 65429,
                214: 65430,
                215: 65431,
                216: 65432,
                217: 65433,
                218: 65434,
                219: 65435,
                220: 65436,
                221: 65437,
                222: 65438,
                223: 65439,
                57408: 28478,
                57409: 28435,
                57410: 28407,
                57411: 28550,
                57412: 28538,
                57413: 28536,
                57414: 28545,
                57415: 28544,
                57416: 28527,
                57417: 28507,
                57418: 28659,
                57419: 28525,
                57420: 28546,
                57421: 28540,
                57422: 28504,
                57423: 28558,
                57424: 28561,
                57425: 28610,
                57426: 28518,
                57427: 28595,
                57428: 28579,
                57429: 28577,
                57430: 28580,
                57431: 28601,
                57432: 28614,
                57433: 28586,
                57434: 28639,
                57435: 28629,
                57436: 28652,
                57437: 28628,
                57438: 28632,
                57439: 28657,
                57440: 28654,
                57441: 28635,
                57442: 28681,
                57443: 28683,
                57444: 28666,
                57445: 28689,
                57446: 28673,
                57447: 28687,
                57448: 28670,
                57449: 28699,
                57450: 28698,
                57451: 28532,
                57452: 28701,
                57453: 28696,
                57454: 28703,
                57455: 28720,
                57456: 28734,
                57457: 28722,
                57458: 28753,
                57459: 28771,
                57460: 28825,
                57461: 28818,
                57462: 28847,
                57463: 28913,
                57464: 28844,
                57465: 28856,
                57466: 28851,
                57467: 28846,
                57468: 28895,
                57469: 28875,
                57470: 28893,
                57472: 28889,
                57473: 28937,
                57474: 28925,
                57475: 28956,
                57476: 28953,
                57477: 29029,
                57478: 29013,
                57479: 29064,
                57480: 29030,
                57481: 29026,
                57482: 29004,
                57483: 29014,
                57484: 29036,
                57485: 29071,
                57486: 29179,
                57487: 29060,
                57488: 29077,
                57489: 29096,
                57490: 29100,
                57491: 29143,
                57492: 29113,
                57493: 29118,
                57494: 29138,
                57495: 29129,
                57496: 29140,
                57497: 29134,
                57498: 29152,
                57499: 29164,
                57500: 29159,
                57501: 29173,
                57502: 29180,
                57503: 29177,
                57504: 29183,
                57505: 29197,
                57506: 29200,
                57507: 29211,
                57508: 29224,
                57509: 29229,
                57510: 29228,
                57511: 29232,
                57512: 29234,
                57513: 29243,
                57514: 29244,
                57515: 29247,
                57516: 29248,
                57517: 29254,
                57518: 29259,
                57519: 29272,
                57520: 29300,
                57521: 29310,
                57522: 29314,
                57523: 29313,
                57524: 29319,
                57525: 29330,
                57526: 29334,
                57527: 29346,
                57528: 29351,
                57529: 29369,
                57530: 29362,
                57531: 29379,
                57532: 29382,
                57533: 29380,
                57534: 29390,
                57535: 29394,
                57536: 29410,
                57537: 29408,
                57538: 29409,
                57539: 29433,
                57540: 29431,
                57541: 20495,
                57542: 29463,
                57543: 29450,
                57544: 29468,
                57545: 29462,
                57546: 29469,
                57547: 29492,
                57548: 29487,
                57549: 29481,
                57550: 29477,
                57551: 29502,
                57552: 29518,
                57553: 29519,
                57554: 40664,
                57555: 29527,
                57556: 29546,
                57557: 29544,
                57558: 29552,
                57559: 29560,
                57560: 29557,
                57561: 29563,
                57562: 29562,
                57563: 29640,
                57564: 29619,
                57565: 29646,
                57566: 29627,
                57567: 29632,
                57568: 29669,
                57569: 29678,
                57570: 29662,
                57571: 29858,
                57572: 29701,
                57573: 29807,
                57574: 29733,
                57575: 29688,
                57576: 29746,
                57577: 29754,
                57578: 29781,
                57579: 29759,
                57580: 29791,
                57581: 29785,
                57582: 29761,
                57583: 29788,
                57584: 29801,
                57585: 29808,
                57586: 29795,
                57587: 29802,
                57588: 29814,
                57589: 29822,
                57590: 29835,
                57591: 29854,
                57592: 29863,
                57593: 29898,
                57594: 29903,
                57595: 29908,
                57596: 29681,
                57664: 29920,
                57665: 29923,
                57666: 29927,
                57667: 29929,
                57668: 29934,
                57669: 29938,
                57670: 29936,
                57671: 29937,
                57672: 29944,
                57673: 29943,
                57674: 29956,
                57675: 29955,
                57676: 29957,
                57677: 29964,
                57678: 29966,
                57679: 29965,
                57680: 29973,
                57681: 29971,
                57682: 29982,
                57683: 29990,
                57684: 29996,
                57685: 30012,
                57686: 30020,
                57687: 30029,
                57688: 30026,
                57689: 30025,
                57690: 30043,
                57691: 30022,
                57692: 30042,
                57693: 30057,
                57694: 30052,
                57695: 30055,
                57696: 30059,
                57697: 30061,
                57698: 30072,
                57699: 30070,
                57700: 30086,
                57701: 30087,
                57702: 30068,
                57703: 30090,
                57704: 30089,
                57705: 30082,
                57706: 30100,
                57707: 30106,
                57708: 30109,
                57709: 30117,
                57710: 30115,
                57711: 30146,
                57712: 30131,
                57713: 30147,
                57714: 30133,
                57715: 30141,
                57716: 30136,
                57717: 30140,
                57718: 30129,
                57719: 30157,
                57720: 30154,
                57721: 30162,
                57722: 30169,
                57723: 30179,
                57724: 30174,
                57725: 30206,
                57726: 30207,
                57728: 30204,
                57729: 30209,
                57730: 30192,
                57731: 30202,
                57732: 30194,
                57733: 30195,
                57734: 30219,
                57735: 30221,
                57736: 30217,
                57737: 30239,
                57738: 30247,
                57739: 30240,
                57740: 30241,
                57741: 30242,
                57742: 30244,
                57743: 30260,
                57744: 30256,
                57745: 30267,
                57746: 30279,
                57747: 30280,
                57748: 30278,
                57749: 30300,
                57750: 30296,
                57751: 30305,
                57752: 30306,
                57753: 30312,
                57754: 30313,
                57755: 30314,
                57756: 30311,
                57757: 30316,
                57758: 30320,
                57759: 30322,
                57760: 30326,
                57761: 30328,
                57762: 30332,
                57763: 30336,
                57764: 30339,
                57765: 30344,
                57766: 30347,
                57767: 30350,
                57768: 30358,
                57769: 30355,
                57770: 30361,
                57771: 30362,
                57772: 30384,
                57773: 30388,
                57774: 30392,
                57775: 30393,
                57776: 30394,
                57777: 30402,
                57778: 30413,
                57779: 30422,
                57780: 30418,
                57781: 30430,
                57782: 30433,
                57783: 30437,
                57784: 30439,
                57785: 30442,
                57786: 34351,
                57787: 30459,
                57788: 30472,
                57789: 30471,
                57790: 30468,
                57791: 30505,
                57792: 30500,
                57793: 30494,
                57794: 30501,
                57795: 30502,
                57796: 30491,
                57797: 30519,
                57798: 30520,
                57799: 30535,
                57800: 30554,
                57801: 30568,
                57802: 30571,
                57803: 30555,
                57804: 30565,
                57805: 30591,
                57806: 30590,
                57807: 30585,
                57808: 30606,
                57809: 30603,
                57810: 30609,
                57811: 30624,
                57812: 30622,
                57813: 30640,
                57814: 30646,
                57815: 30649,
                57816: 30655,
                57817: 30652,
                57818: 30653,
                57819: 30651,
                57820: 30663,
                57821: 30669,
                57822: 30679,
                57823: 30682,
                57824: 30684,
                57825: 30691,
                57826: 30702,
                57827: 30716,
                57828: 30732,
                57829: 30738,
                57830: 31014,
                57831: 30752,
                57832: 31018,
                57833: 30789,
                57834: 30862,
                57835: 30836,
                57836: 30854,
                57837: 30844,
                57838: 30874,
                57839: 30860,
                57840: 30883,
                57841: 30901,
                57842: 30890,
                57843: 30895,
                57844: 30929,
                57845: 30918,
                57846: 30923,
                57847: 30932,
                57848: 30910,
                57849: 30908,
                57850: 30917,
                57851: 30922,
                57852: 30956,
                57920: 30951,
                57921: 30938,
                57922: 30973,
                57923: 30964,
                57924: 30983,
                57925: 30994,
                57926: 30993,
                57927: 31001,
                57928: 31020,
                57929: 31019,
                57930: 31040,
                57931: 31072,
                57932: 31063,
                57933: 31071,
                57934: 31066,
                57935: 31061,
                57936: 31059,
                57937: 31098,
                57938: 31103,
                57939: 31114,
                57940: 31133,
                57941: 31143,
                57942: 40779,
                57943: 31146,
                57944: 31150,
                57945: 31155,
                57946: 31161,
                57947: 31162,
                57948: 31177,
                57949: 31189,
                57950: 31207,
                57951: 31212,
                57952: 31201,
                57953: 31203,
                57954: 31240,
                57955: 31245,
                57956: 31256,
                57957: 31257,
                57958: 31264,
                57959: 31263,
                57960: 31104,
                57961: 31281,
                57962: 31291,
                57963: 31294,
                57964: 31287,
                57965: 31299,
                57966: 31319,
                57967: 31305,
                57968: 31329,
                57969: 31330,
                57970: 31337,
                57971: 40861,
                57972: 31344,
                57973: 31353,
                57974: 31357,
                57975: 31368,
                57976: 31383,
                57977: 31381,
                57978: 31384,
                57979: 31382,
                57980: 31401,
                57981: 31432,
                57982: 31408,
                57984: 31414,
                57985: 31429,
                57986: 31428,
                57987: 31423,
                57988: 36995,
                57989: 31431,
                57990: 31434,
                57991: 31437,
                57992: 31439,
                57993: 31445,
                57994: 31443,
                57995: 31449,
                57996: 31450,
                57997: 31453,
                57998: 31457,
                57999: 31458,
                58e3: 31462,
                58001: 31469,
                58002: 31472,
                58003: 31490,
                58004: 31503,
                58005: 31498,
                58006: 31494,
                58007: 31539,
                58008: 31512,
                58009: 31513,
                58010: 31518,
                58011: 31541,
                58012: 31528,
                58013: 31542,
                58014: 31568,
                58015: 31610,
                58016: 31492,
                58017: 31565,
                58018: 31499,
                58019: 31564,
                58020: 31557,
                58021: 31605,
                58022: 31589,
                58023: 31604,
                58024: 31591,
                58025: 31600,
                58026: 31601,
                58027: 31596,
                58028: 31598,
                58029: 31645,
                58030: 31640,
                58031: 31647,
                58032: 31629,
                58033: 31644,
                58034: 31642,
                58035: 31627,
                58036: 31634,
                58037: 31631,
                58038: 31581,
                58039: 31641,
                58040: 31691,
                58041: 31681,
                58042: 31692,
                58043: 31695,
                58044: 31668,
                58045: 31686,
                58046: 31709,
                58047: 31721,
                58048: 31761,
                58049: 31764,
                58050: 31718,
                58051: 31717,
                58052: 31840,
                58053: 31744,
                58054: 31751,
                58055: 31763,
                58056: 31731,
                58057: 31735,
                58058: 31767,
                58059: 31757,
                58060: 31734,
                58061: 31779,
                58062: 31783,
                58063: 31786,
                58064: 31775,
                58065: 31799,
                58066: 31787,
                58067: 31805,
                58068: 31820,
                58069: 31811,
                58070: 31828,
                58071: 31823,
                58072: 31808,
                58073: 31824,
                58074: 31832,
                58075: 31839,
                58076: 31844,
                58077: 31830,
                58078: 31845,
                58079: 31852,
                58080: 31861,
                58081: 31875,
                58082: 31888,
                58083: 31908,
                58084: 31917,
                58085: 31906,
                58086: 31915,
                58087: 31905,
                58088: 31912,
                58089: 31923,
                58090: 31922,
                58091: 31921,
                58092: 31918,
                58093: 31929,
                58094: 31933,
                58095: 31936,
                58096: 31941,
                58097: 31938,
                58098: 31960,
                58099: 31954,
                58100: 31964,
                58101: 31970,
                58102: 39739,
                58103: 31983,
                58104: 31986,
                58105: 31988,
                58106: 31990,
                58107: 31994,
                58108: 32006,
                58176: 32002,
                58177: 32028,
                58178: 32021,
                58179: 32010,
                58180: 32069,
                58181: 32075,
                58182: 32046,
                58183: 32050,
                58184: 32063,
                58185: 32053,
                58186: 32070,
                58187: 32115,
                58188: 32086,
                58189: 32078,
                58190: 32114,
                58191: 32104,
                58192: 32110,
                58193: 32079,
                58194: 32099,
                58195: 32147,
                58196: 32137,
                58197: 32091,
                58198: 32143,
                58199: 32125,
                58200: 32155,
                58201: 32186,
                58202: 32174,
                58203: 32163,
                58204: 32181,
                58205: 32199,
                58206: 32189,
                58207: 32171,
                58208: 32317,
                58209: 32162,
                58210: 32175,
                58211: 32220,
                58212: 32184,
                58213: 32159,
                58214: 32176,
                58215: 32216,
                58216: 32221,
                58217: 32228,
                58218: 32222,
                58219: 32251,
                58220: 32242,
                58221: 32225,
                58222: 32261,
                58223: 32266,
                58224: 32291,
                58225: 32289,
                58226: 32274,
                58227: 32305,
                58228: 32287,
                58229: 32265,
                58230: 32267,
                58231: 32290,
                58232: 32326,
                58233: 32358,
                58234: 32315,
                58235: 32309,
                58236: 32313,
                58237: 32323,
                58238: 32311,
                58240: 32306,
                58241: 32314,
                58242: 32359,
                58243: 32349,
                58244: 32342,
                58245: 32350,
                58246: 32345,
                58247: 32346,
                58248: 32377,
                58249: 32362,
                58250: 32361,
                58251: 32380,
                58252: 32379,
                58253: 32387,
                58254: 32213,
                58255: 32381,
                58256: 36782,
                58257: 32383,
                58258: 32392,
                58259: 32393,
                58260: 32396,
                58261: 32402,
                58262: 32400,
                58263: 32403,
                58264: 32404,
                58265: 32406,
                58266: 32398,
                58267: 32411,
                58268: 32412,
                58269: 32568,
                58270: 32570,
                58271: 32581,
                58272: 32588,
                58273: 32589,
                58274: 32590,
                58275: 32592,
                58276: 32593,
                58277: 32597,
                58278: 32596,
                58279: 32600,
                58280: 32607,
                58281: 32608,
                58282: 32616,
                58283: 32617,
                58284: 32615,
                58285: 32632,
                58286: 32642,
                58287: 32646,
                58288: 32643,
                58289: 32648,
                58290: 32647,
                58291: 32652,
                58292: 32660,
                58293: 32670,
                58294: 32669,
                58295: 32666,
                58296: 32675,
                58297: 32687,
                58298: 32690,
                58299: 32697,
                58300: 32686,
                58301: 32694,
                58302: 32696,
                58303: 35697,
                58304: 32709,
                58305: 32710,
                58306: 32714,
                58307: 32725,
                58308: 32724,
                58309: 32737,
                58310: 32742,
                58311: 32745,
                58312: 32755,
                58313: 32761,
                58314: 39132,
                58315: 32774,
                58316: 32772,
                58317: 32779,
                58318: 32786,
                58319: 32792,
                58320: 32793,
                58321: 32796,
                58322: 32801,
                58323: 32808,
                58324: 32831,
                58325: 32827,
                58326: 32842,
                58327: 32838,
                58328: 32850,
                58329: 32856,
                58330: 32858,
                58331: 32863,
                58332: 32866,
                58333: 32872,
                58334: 32883,
                58335: 32882,
                58336: 32880,
                58337: 32886,
                58338: 32889,
                58339: 32893,
                58340: 32895,
                58341: 32900,
                58342: 32902,
                58343: 32901,
                58344: 32923,
                58345: 32915,
                58346: 32922,
                58347: 32941,
                58348: 20880,
                58349: 32940,
                58350: 32987,
                58351: 32997,
                58352: 32985,
                58353: 32989,
                58354: 32964,
                58355: 32986,
                58356: 32982,
                58357: 33033,
                58358: 33007,
                58359: 33009,
                58360: 33051,
                58361: 33065,
                58362: 33059,
                58363: 33071,
                58364: 33099,
                58432: 38539,
                58433: 33094,
                58434: 33086,
                58435: 33107,
                58436: 33105,
                58437: 33020,
                58438: 33137,
                58439: 33134,
                58440: 33125,
                58441: 33126,
                58442: 33140,
                58443: 33155,
                58444: 33160,
                58445: 33162,
                58446: 33152,
                58447: 33154,
                58448: 33184,
                58449: 33173,
                58450: 33188,
                58451: 33187,
                58452: 33119,
                58453: 33171,
                58454: 33193,
                58455: 33200,
                58456: 33205,
                58457: 33214,
                58458: 33208,
                58459: 33213,
                58460: 33216,
                58461: 33218,
                58462: 33210,
                58463: 33225,
                58464: 33229,
                58465: 33233,
                58466: 33241,
                58467: 33240,
                58468: 33224,
                58469: 33242,
                58470: 33247,
                58471: 33248,
                58472: 33255,
                58473: 33274,
                58474: 33275,
                58475: 33278,
                58476: 33281,
                58477: 33282,
                58478: 33285,
                58479: 33287,
                58480: 33290,
                58481: 33293,
                58482: 33296,
                58483: 33302,
                58484: 33321,
                58485: 33323,
                58486: 33336,
                58487: 33331,
                58488: 33344,
                58489: 33369,
                58490: 33368,
                58491: 33373,
                58492: 33370,
                58493: 33375,
                58494: 33380,
                58496: 33378,
                58497: 33384,
                58498: 33386,
                58499: 33387,
                58500: 33326,
                58501: 33393,
                58502: 33399,
                58503: 33400,
                58504: 33406,
                58505: 33421,
                58506: 33426,
                58507: 33451,
                58508: 33439,
                58509: 33467,
                58510: 33452,
                58511: 33505,
                58512: 33507,
                58513: 33503,
                58514: 33490,
                58515: 33524,
                58516: 33523,
                58517: 33530,
                58518: 33683,
                58519: 33539,
                58520: 33531,
                58521: 33529,
                58522: 33502,
                58523: 33542,
                58524: 33500,
                58525: 33545,
                58526: 33497,
                58527: 33589,
                58528: 33588,
                58529: 33558,
                58530: 33586,
                58531: 33585,
                58532: 33600,
                58533: 33593,
                58534: 33616,
                58535: 33605,
                58536: 33583,
                58537: 33579,
                58538: 33559,
                58539: 33560,
                58540: 33669,
                58541: 33690,
                58542: 33706,
                58543: 33695,
                58544: 33698,
                58545: 33686,
                58546: 33571,
                58547: 33678,
                58548: 33671,
                58549: 33674,
                58550: 33660,
                58551: 33717,
                58552: 33651,
                58553: 33653,
                58554: 33696,
                58555: 33673,
                58556: 33704,
                58557: 33780,
                58558: 33811,
                58559: 33771,
                58560: 33742,
                58561: 33789,
                58562: 33795,
                58563: 33752,
                58564: 33803,
                58565: 33729,
                58566: 33783,
                58567: 33799,
                58568: 33760,
                58569: 33778,
                58570: 33805,
                58571: 33826,
                58572: 33824,
                58573: 33725,
                58574: 33848,
                58575: 34054,
                58576: 33787,
                58577: 33901,
                58578: 33834,
                58579: 33852,
                58580: 34138,
                58581: 33924,
                58582: 33911,
                58583: 33899,
                58584: 33965,
                58585: 33902,
                58586: 33922,
                58587: 33897,
                58588: 33862,
                58589: 33836,
                58590: 33903,
                58591: 33913,
                58592: 33845,
                58593: 33994,
                58594: 33890,
                58595: 33977,
                58596: 33983,
                58597: 33951,
                58598: 34009,
                58599: 33997,
                58600: 33979,
                58601: 34010,
                58602: 34e3,
                58603: 33985,
                58604: 33990,
                58605: 34006,
                58606: 33953,
                58607: 34081,
                58608: 34047,
                58609: 34036,
                58610: 34071,
                58611: 34072,
                58612: 34092,
                58613: 34079,
                58614: 34069,
                58615: 34068,
                58616: 34044,
                58617: 34112,
                58618: 34147,
                58619: 34136,
                58620: 34120,
                58688: 34113,
                58689: 34306,
                58690: 34123,
                58691: 34133,
                58692: 34176,
                58693: 34212,
                58694: 34184,
                58695: 34193,
                58696: 34186,
                58697: 34216,
                58698: 34157,
                58699: 34196,
                58700: 34203,
                58701: 34282,
                58702: 34183,
                58703: 34204,
                58704: 34167,
                58705: 34174,
                58706: 34192,
                58707: 34249,
                58708: 34234,
                58709: 34255,
                58710: 34233,
                58711: 34256,
                58712: 34261,
                58713: 34269,
                58714: 34277,
                58715: 34268,
                58716: 34297,
                58717: 34314,
                58718: 34323,
                58719: 34315,
                58720: 34302,
                58721: 34298,
                58722: 34310,
                58723: 34338,
                58724: 34330,
                58725: 34352,
                58726: 34367,
                58727: 34381,
                58728: 20053,
                58729: 34388,
                58730: 34399,
                58731: 34407,
                58732: 34417,
                58733: 34451,
                58734: 34467,
                58735: 34473,
                58736: 34474,
                58737: 34443,
                58738: 34444,
                58739: 34486,
                58740: 34479,
                58741: 34500,
                58742: 34502,
                58743: 34480,
                58744: 34505,
                58745: 34851,
                58746: 34475,
                58747: 34516,
                58748: 34526,
                58749: 34537,
                58750: 34540,
                58752: 34527,
                58753: 34523,
                58754: 34543,
                58755: 34578,
                58756: 34566,
                58757: 34568,
                58758: 34560,
                58759: 34563,
                58760: 34555,
                58761: 34577,
                58762: 34569,
                58763: 34573,
                58764: 34553,
                58765: 34570,
                58766: 34612,
                58767: 34623,
                58768: 34615,
                58769: 34619,
                58770: 34597,
                58771: 34601,
                58772: 34586,
                58773: 34656,
                58774: 34655,
                58775: 34680,
                58776: 34636,
                58777: 34638,
                58778: 34676,
                58779: 34647,
                58780: 34664,
                58781: 34670,
                58782: 34649,
                58783: 34643,
                58784: 34659,
                58785: 34666,
                58786: 34821,
                58787: 34722,
                58788: 34719,
                58789: 34690,
                58790: 34735,
                58791: 34763,
                58792: 34749,
                58793: 34752,
                58794: 34768,
                58795: 38614,
                58796: 34731,
                58797: 34756,
                58798: 34739,
                58799: 34759,
                58800: 34758,
                58801: 34747,
                58802: 34799,
                58803: 34802,
                58804: 34784,
                58805: 34831,
                58806: 34829,
                58807: 34814,
                58808: 34806,
                58809: 34807,
                58810: 34830,
                58811: 34770,
                58812: 34833,
                58813: 34838,
                58814: 34837,
                58815: 34850,
                58816: 34849,
                58817: 34865,
                58818: 34870,
                58819: 34873,
                58820: 34855,
                58821: 34875,
                58822: 34884,
                58823: 34882,
                58824: 34898,
                58825: 34905,
                58826: 34910,
                58827: 34914,
                58828: 34923,
                58829: 34945,
                58830: 34942,
                58831: 34974,
                58832: 34933,
                58833: 34941,
                58834: 34997,
                58835: 34930,
                58836: 34946,
                58837: 34967,
                58838: 34962,
                58839: 34990,
                58840: 34969,
                58841: 34978,
                58842: 34957,
                58843: 34980,
                58844: 34992,
                58845: 35007,
                58846: 34993,
                58847: 35011,
                58848: 35012,
                58849: 35028,
                58850: 35032,
                58851: 35033,
                58852: 35037,
                58853: 35065,
                58854: 35074,
                58855: 35068,
                58856: 35060,
                58857: 35048,
                58858: 35058,
                58859: 35076,
                58860: 35084,
                58861: 35082,
                58862: 35091,
                58863: 35139,
                58864: 35102,
                58865: 35109,
                58866: 35114,
                58867: 35115,
                58868: 35137,
                58869: 35140,
                58870: 35131,
                58871: 35126,
                58872: 35128,
                58873: 35148,
                58874: 35101,
                58875: 35168,
                58876: 35166,
                58944: 35174,
                58945: 35172,
                58946: 35181,
                58947: 35178,
                58948: 35183,
                58949: 35188,
                58950: 35191,
                58951: 35198,
                58952: 35203,
                58953: 35208,
                58954: 35210,
                58955: 35219,
                58956: 35224,
                58957: 35233,
                58958: 35241,
                58959: 35238,
                58960: 35244,
                58961: 35247,
                58962: 35250,
                58963: 35258,
                58964: 35261,
                58965: 35263,
                58966: 35264,
                58967: 35290,
                58968: 35292,
                58969: 35293,
                58970: 35303,
                58971: 35316,
                58972: 35320,
                58973: 35331,
                58974: 35350,
                58975: 35344,
                58976: 35340,
                58977: 35355,
                58978: 35357,
                58979: 35365,
                58980: 35382,
                58981: 35393,
                58982: 35419,
                58983: 35410,
                58984: 35398,
                58985: 35400,
                58986: 35452,
                58987: 35437,
                58988: 35436,
                58989: 35426,
                58990: 35461,
                58991: 35458,
                58992: 35460,
                58993: 35496,
                58994: 35489,
                58995: 35473,
                58996: 35493,
                58997: 35494,
                58998: 35482,
                58999: 35491,
                59e3: 35524,
                59001: 35533,
                59002: 35522,
                59003: 35546,
                59004: 35563,
                59005: 35571,
                59006: 35559,
                59008: 35556,
                59009: 35569,
                59010: 35604,
                59011: 35552,
                59012: 35554,
                59013: 35575,
                59014: 35550,
                59015: 35547,
                59016: 35596,
                59017: 35591,
                59018: 35610,
                59019: 35553,
                59020: 35606,
                59021: 35600,
                59022: 35607,
                59023: 35616,
                59024: 35635,
                59025: 38827,
                59026: 35622,
                59027: 35627,
                59028: 35646,
                59029: 35624,
                59030: 35649,
                59031: 35660,
                59032: 35663,
                59033: 35662,
                59034: 35657,
                59035: 35670,
                59036: 35675,
                59037: 35674,
                59038: 35691,
                59039: 35679,
                59040: 35692,
                59041: 35695,
                59042: 35700,
                59043: 35709,
                59044: 35712,
                59045: 35724,
                59046: 35726,
                59047: 35730,
                59048: 35731,
                59049: 35734,
                59050: 35737,
                59051: 35738,
                59052: 35898,
                59053: 35905,
                59054: 35903,
                59055: 35912,
                59056: 35916,
                59057: 35918,
                59058: 35920,
                59059: 35925,
                59060: 35938,
                59061: 35948,
                59062: 35960,
                59063: 35962,
                59064: 35970,
                59065: 35977,
                59066: 35973,
                59067: 35978,
                59068: 35981,
                59069: 35982,
                59070: 35988,
                59071: 35964,
                59072: 35992,
                59073: 25117,
                59074: 36013,
                59075: 36010,
                59076: 36029,
                59077: 36018,
                59078: 36019,
                59079: 36014,
                59080: 36022,
                59081: 36040,
                59082: 36033,
                59083: 36068,
                59084: 36067,
                59085: 36058,
                59086: 36093,
                59087: 36090,
                59088: 36091,
                59089: 36100,
                59090: 36101,
                59091: 36106,
                59092: 36103,
                59093: 36111,
                59094: 36109,
                59095: 36112,
                59096: 40782,
                59097: 36115,
                59098: 36045,
                59099: 36116,
                59100: 36118,
                59101: 36199,
                59102: 36205,
                59103: 36209,
                59104: 36211,
                59105: 36225,
                59106: 36249,
                59107: 36290,
                59108: 36286,
                59109: 36282,
                59110: 36303,
                59111: 36314,
                59112: 36310,
                59113: 36300,
                59114: 36315,
                59115: 36299,
                59116: 36330,
                59117: 36331,
                59118: 36319,
                59119: 36323,
                59120: 36348,
                59121: 36360,
                59122: 36361,
                59123: 36351,
                59124: 36381,
                59125: 36382,
                59126: 36368,
                59127: 36383,
                59128: 36418,
                59129: 36405,
                59130: 36400,
                59131: 36404,
                59132: 36426,
                59200: 36423,
                59201: 36425,
                59202: 36428,
                59203: 36432,
                59204: 36424,
                59205: 36441,
                59206: 36452,
                59207: 36448,
                59208: 36394,
                59209: 36451,
                59210: 36437,
                59211: 36470,
                59212: 36466,
                59213: 36476,
                59214: 36481,
                59215: 36487,
                59216: 36485,
                59217: 36484,
                59218: 36491,
                59219: 36490,
                59220: 36499,
                59221: 36497,
                59222: 36500,
                59223: 36505,
                59224: 36522,
                59225: 36513,
                59226: 36524,
                59227: 36528,
                59228: 36550,
                59229: 36529,
                59230: 36542,
                59231: 36549,
                59232: 36552,
                59233: 36555,
                59234: 36571,
                59235: 36579,
                59236: 36604,
                59237: 36603,
                59238: 36587,
                59239: 36606,
                59240: 36618,
                59241: 36613,
                59242: 36629,
                59243: 36626,
                59244: 36633,
                59245: 36627,
                59246: 36636,
                59247: 36639,
                59248: 36635,
                59249: 36620,
                59250: 36646,
                59251: 36659,
                59252: 36667,
                59253: 36665,
                59254: 36677,
                59255: 36674,
                59256: 36670,
                59257: 36684,
                59258: 36681,
                59259: 36678,
                59260: 36686,
                59261: 36695,
                59262: 36700,
                59264: 36706,
                59265: 36707,
                59266: 36708,
                59267: 36764,
                59268: 36767,
                59269: 36771,
                59270: 36781,
                59271: 36783,
                59272: 36791,
                59273: 36826,
                59274: 36837,
                59275: 36834,
                59276: 36842,
                59277: 36847,
                59278: 36999,
                59279: 36852,
                59280: 36869,
                59281: 36857,
                59282: 36858,
                59283: 36881,
                59284: 36885,
                59285: 36897,
                59286: 36877,
                59287: 36894,
                59288: 36886,
                59289: 36875,
                59290: 36903,
                59291: 36918,
                59292: 36917,
                59293: 36921,
                59294: 36856,
                59295: 36943,
                59296: 36944,
                59297: 36945,
                59298: 36946,
                59299: 36878,
                59300: 36937,
                59301: 36926,
                59302: 36950,
                59303: 36952,
                59304: 36958,
                59305: 36968,
                59306: 36975,
                59307: 36982,
                59308: 38568,
                59309: 36978,
                59310: 36994,
                59311: 36989,
                59312: 36993,
                59313: 36992,
                59314: 37002,
                59315: 37001,
                59316: 37007,
                59317: 37032,
                59318: 37039,
                59319: 37041,
                59320: 37045,
                59321: 37090,
                59322: 37092,
                59323: 25160,
                59324: 37083,
                59325: 37122,
                59326: 37138,
                59327: 37145,
                59328: 37170,
                59329: 37168,
                59330: 37194,
                59331: 37206,
                59332: 37208,
                59333: 37219,
                59334: 37221,
                59335: 37225,
                59336: 37235,
                59337: 37234,
                59338: 37259,
                59339: 37257,
                59340: 37250,
                59341: 37282,
                59342: 37291,
                59343: 37295,
                59344: 37290,
                59345: 37301,
                59346: 37300,
                59347: 37306,
                59348: 37312,
                59349: 37313,
                59350: 37321,
                59351: 37323,
                59352: 37328,
                59353: 37334,
                59354: 37343,
                59355: 37345,
                59356: 37339,
                59357: 37372,
                59358: 37365,
                59359: 37366,
                59360: 37406,
                59361: 37375,
                59362: 37396,
                59363: 37420,
                59364: 37397,
                59365: 37393,
                59366: 37470,
                59367: 37463,
                59368: 37445,
                59369: 37449,
                59370: 37476,
                59371: 37448,
                59372: 37525,
                59373: 37439,
                59374: 37451,
                59375: 37456,
                59376: 37532,
                59377: 37526,
                59378: 37523,
                59379: 37531,
                59380: 37466,
                59381: 37583,
                59382: 37561,
                59383: 37559,
                59384: 37609,
                59385: 37647,
                59386: 37626,
                59387: 37700,
                59388: 37678,
                59456: 37657,
                59457: 37666,
                59458: 37658,
                59459: 37667,
                59460: 37690,
                59461: 37685,
                59462: 37691,
                59463: 37724,
                59464: 37728,
                59465: 37756,
                59466: 37742,
                59467: 37718,
                59468: 37808,
                59469: 37804,
                59470: 37805,
                59471: 37780,
                59472: 37817,
                59473: 37846,
                59474: 37847,
                59475: 37864,
                59476: 37861,
                59477: 37848,
                59478: 37827,
                59479: 37853,
                59480: 37840,
                59481: 37832,
                59482: 37860,
                59483: 37914,
                59484: 37908,
                59485: 37907,
                59486: 37891,
                59487: 37895,
                59488: 37904,
                59489: 37942,
                59490: 37931,
                59491: 37941,
                59492: 37921,
                59493: 37946,
                59494: 37953,
                59495: 37970,
                59496: 37956,
                59497: 37979,
                59498: 37984,
                59499: 37986,
                59500: 37982,
                59501: 37994,
                59502: 37417,
                59503: 38e3,
                59504: 38005,
                59505: 38007,
                59506: 38013,
                59507: 37978,
                59508: 38012,
                59509: 38014,
                59510: 38017,
                59511: 38015,
                59512: 38274,
                59513: 38279,
                59514: 38282,
                59515: 38292,
                59516: 38294,
                59517: 38296,
                59518: 38297,
                59520: 38304,
                59521: 38312,
                59522: 38311,
                59523: 38317,
                59524: 38332,
                59525: 38331,
                59526: 38329,
                59527: 38334,
                59528: 38346,
                59529: 28662,
                59530: 38339,
                59531: 38349,
                59532: 38348,
                59533: 38357,
                59534: 38356,
                59535: 38358,
                59536: 38364,
                59537: 38369,
                59538: 38373,
                59539: 38370,
                59540: 38433,
                59541: 38440,
                59542: 38446,
                59543: 38447,
                59544: 38466,
                59545: 38476,
                59546: 38479,
                59547: 38475,
                59548: 38519,
                59549: 38492,
                59550: 38494,
                59551: 38493,
                59552: 38495,
                59553: 38502,
                59554: 38514,
                59555: 38508,
                59556: 38541,
                59557: 38552,
                59558: 38549,
                59559: 38551,
                59560: 38570,
                59561: 38567,
                59562: 38577,
                59563: 38578,
                59564: 38576,
                59565: 38580,
                59566: 38582,
                59567: 38584,
                59568: 38585,
                59569: 38606,
                59570: 38603,
                59571: 38601,
                59572: 38605,
                59573: 35149,
                59574: 38620,
                59575: 38669,
                59576: 38613,
                59577: 38649,
                59578: 38660,
                59579: 38662,
                59580: 38664,
                59581: 38675,
                59582: 38670,
                59583: 38673,
                59584: 38671,
                59585: 38678,
                59586: 38681,
                59587: 38692,
                59588: 38698,
                59589: 38704,
                59590: 38713,
                59591: 38717,
                59592: 38718,
                59593: 38724,
                59594: 38726,
                59595: 38728,
                59596: 38722,
                59597: 38729,
                59598: 38748,
                59599: 38752,
                59600: 38756,
                59601: 38758,
                59602: 38760,
                59603: 21202,
                59604: 38763,
                59605: 38769,
                59606: 38777,
                59607: 38789,
                59608: 38780,
                59609: 38785,
                59610: 38778,
                59611: 38790,
                59612: 38795,
                59613: 38799,
                59614: 38800,
                59615: 38812,
                59616: 38824,
                59617: 38822,
                59618: 38819,
                59619: 38835,
                59620: 38836,
                59621: 38851,
                59622: 38854,
                59623: 38856,
                59624: 38859,
                59625: 38876,
                59626: 38893,
                59627: 40783,
                59628: 38898,
                59629: 31455,
                59630: 38902,
                59631: 38901,
                59632: 38927,
                59633: 38924,
                59634: 38968,
                59635: 38948,
                59636: 38945,
                59637: 38967,
                59638: 38973,
                59639: 38982,
                59640: 38991,
                59641: 38987,
                59642: 39019,
                59643: 39023,
                59644: 39024,
                59712: 39025,
                59713: 39028,
                59714: 39027,
                59715: 39082,
                59716: 39087,
                59717: 39089,
                59718: 39094,
                59719: 39108,
                59720: 39107,
                59721: 39110,
                59722: 39145,
                59723: 39147,
                59724: 39171,
                59725: 39177,
                59726: 39186,
                59727: 39188,
                59728: 39192,
                59729: 39201,
                59730: 39197,
                59731: 39198,
                59732: 39204,
                59733: 39200,
                59734: 39212,
                59735: 39214,
                59736: 39229,
                59737: 39230,
                59738: 39234,
                59739: 39241,
                59740: 39237,
                59741: 39248,
                59742: 39243,
                59743: 39249,
                59744: 39250,
                59745: 39244,
                59746: 39253,
                59747: 39319,
                59748: 39320,
                59749: 39333,
                59750: 39341,
                59751: 39342,
                59752: 39356,
                59753: 39391,
                59754: 39387,
                59755: 39389,
                59756: 39384,
                59757: 39377,
                59758: 39405,
                59759: 39406,
                59760: 39409,
                59761: 39410,
                59762: 39419,
                59763: 39416,
                59764: 39425,
                59765: 39439,
                59766: 39429,
                59767: 39394,
                59768: 39449,
                59769: 39467,
                59770: 39479,
                59771: 39493,
                59772: 39490,
                59773: 39488,
                59774: 39491,
                59776: 39486,
                59777: 39509,
                59778: 39501,
                59779: 39515,
                59780: 39511,
                59781: 39519,
                59782: 39522,
                59783: 39525,
                59784: 39524,
                59785: 39529,
                59786: 39531,
                59787: 39530,
                59788: 39597,
                59789: 39600,
                59790: 39612,
                59791: 39616,
                59792: 39631,
                59793: 39633,
                59794: 39635,
                59795: 39636,
                59796: 39646,
                59797: 39647,
                59798: 39650,
                59799: 39651,
                59800: 39654,
                59801: 39663,
                59802: 39659,
                59803: 39662,
                59804: 39668,
                59805: 39665,
                59806: 39671,
                59807: 39675,
                59808: 39686,
                59809: 39704,
                59810: 39706,
                59811: 39711,
                59812: 39714,
                59813: 39715,
                59814: 39717,
                59815: 39719,
                59816: 39720,
                59817: 39721,
                59818: 39722,
                59819: 39726,
                59820: 39727,
                59821: 39730,
                59822: 39748,
                59823: 39747,
                59824: 39759,
                59825: 39757,
                59826: 39758,
                59827: 39761,
                59828: 39768,
                59829: 39796,
                59830: 39827,
                59831: 39811,
                59832: 39825,
                59833: 39830,
                59834: 39831,
                59835: 39839,
                59836: 39840,
                59837: 39848,
                59838: 39860,
                59839: 39872,
                59840: 39882,
                59841: 39865,
                59842: 39878,
                59843: 39887,
                59844: 39889,
                59845: 39890,
                59846: 39907,
                59847: 39906,
                59848: 39908,
                59849: 39892,
                59850: 39905,
                59851: 39994,
                59852: 39922,
                59853: 39921,
                59854: 39920,
                59855: 39957,
                59856: 39956,
                59857: 39945,
                59858: 39955,
                59859: 39948,
                59860: 39942,
                59861: 39944,
                59862: 39954,
                59863: 39946,
                59864: 39940,
                59865: 39982,
                59866: 39963,
                59867: 39973,
                59868: 39972,
                59869: 39969,
                59870: 39984,
                59871: 40007,
                59872: 39986,
                59873: 40006,
                59874: 39998,
                59875: 40026,
                59876: 40032,
                59877: 40039,
                59878: 40054,
                59879: 40056,
                59880: 40167,
                59881: 40172,
                59882: 40176,
                59883: 40201,
                59884: 40200,
                59885: 40171,
                59886: 40195,
                59887: 40198,
                59888: 40234,
                59889: 40230,
                59890: 40367,
                59891: 40227,
                59892: 40223,
                59893: 40260,
                59894: 40213,
                59895: 40210,
                59896: 40257,
                59897: 40255,
                59898: 40254,
                59899: 40262,
                59900: 40264,
                59968: 40285,
                59969: 40286,
                59970: 40292,
                59971: 40273,
                59972: 40272,
                59973: 40281,
                59974: 40306,
                59975: 40329,
                59976: 40327,
                59977: 40363,
                59978: 40303,
                59979: 40314,
                59980: 40346,
                59981: 40356,
                59982: 40361,
                59983: 40370,
                59984: 40388,
                59985: 40385,
                59986: 40379,
                59987: 40376,
                59988: 40378,
                59989: 40390,
                59990: 40399,
                59991: 40386,
                59992: 40409,
                59993: 40403,
                59994: 40440,
                59995: 40422,
                59996: 40429,
                59997: 40431,
                59998: 40445,
                59999: 40474,
                6e4: 40475,
                60001: 40478,
                60002: 40565,
                60003: 40569,
                60004: 40573,
                60005: 40577,
                60006: 40584,
                60007: 40587,
                60008: 40588,
                60009: 40594,
                60010: 40597,
                60011: 40593,
                60012: 40605,
                60013: 40613,
                60014: 40617,
                60015: 40632,
                60016: 40618,
                60017: 40621,
                60018: 38753,
                60019: 40652,
                60020: 40654,
                60021: 40655,
                60022: 40656,
                60023: 40660,
                60024: 40668,
                60025: 40670,
                60026: 40669,
                60027: 40672,
                60028: 40677,
                60029: 40680,
                60030: 40687,
                60032: 40692,
                60033: 40694,
                60034: 40695,
                60035: 40697,
                60036: 40699,
                60037: 40700,
                60038: 40701,
                60039: 40711,
                60040: 40712,
                60041: 30391,
                60042: 40725,
                60043: 40737,
                60044: 40748,
                60045: 40766,
                60046: 40778,
                60047: 40786,
                60048: 40788,
                60049: 40803,
                60050: 40799,
                60051: 40800,
                60052: 40801,
                60053: 40806,
                60054: 40807,
                60055: 40812,
                60056: 40810,
                60057: 40823,
                60058: 40818,
                60059: 40822,
                60060: 40853,
                60061: 40860,
                60062: 40864,
                60063: 22575,
                60064: 27079,
                60065: 36953,
                60066: 29796,
                60067: 20956,
                60068: 29081
              };
            }),
            /* 9 */
            /***/
            (function(module2, exports2, __webpack_require__) {
              "use strict";
              Object.defineProperty(exports2, "__esModule", { value: true });
              var GenericGF_1 = __webpack_require__(1);
              var GenericGFPoly_1 = __webpack_require__(2);
              function runEuclideanAlgorithm(field, a, b, R) {
                var _a;
                if (a.degree() < b.degree()) {
                  _a = [b, a], a = _a[0], b = _a[1];
                }
                var rLast = a;
                var r = b;
                var tLast = field.zero;
                var t = field.one;
                while (r.degree() >= R / 2) {
                  var rLastLast = rLast;
                  var tLastLast = tLast;
                  rLast = r;
                  tLast = t;
                  if (rLast.isZero()) {
                    return null;
                  }
                  r = rLastLast;
                  var q2 = field.zero;
                  var denominatorLeadingTerm = rLast.getCoefficient(rLast.degree());
                  var dltInverse = field.inverse(denominatorLeadingTerm);
                  while (r.degree() >= rLast.degree() && !r.isZero()) {
                    var degreeDiff = r.degree() - rLast.degree();
                    var scale = field.multiply(r.getCoefficient(r.degree()), dltInverse);
                    q2 = q2.addOrSubtract(field.buildMonomial(degreeDiff, scale));
                    r = r.addOrSubtract(rLast.multiplyByMonomial(degreeDiff, scale));
                  }
                  t = q2.multiplyPoly(tLast).addOrSubtract(tLastLast);
                  if (r.degree() >= rLast.degree()) {
                    return null;
                  }
                }
                var sigmaTildeAtZero = t.getCoefficient(0);
                if (sigmaTildeAtZero === 0) {
                  return null;
                }
                var inverse = field.inverse(sigmaTildeAtZero);
                return [t.multiply(inverse), r.multiply(inverse)];
              }
              function findErrorLocations(field, errorLocator) {
                var numErrors = errorLocator.degree();
                if (numErrors === 1) {
                  return [errorLocator.getCoefficient(1)];
                }
                var result = new Array(numErrors);
                var errorCount = 0;
                for (var i4 = 1; i4 < field.size && errorCount < numErrors; i4++) {
                  if (errorLocator.evaluateAt(i4) === 0) {
                    result[errorCount] = field.inverse(i4);
                    errorCount++;
                  }
                }
                if (errorCount !== numErrors) {
                  return null;
                }
                return result;
              }
              function findErrorMagnitudes(field, errorEvaluator, errorLocations) {
                var s = errorLocations.length;
                var result = new Array(s);
                for (var i4 = 0; i4 < s; i4++) {
                  var xiInverse = field.inverse(errorLocations[i4]);
                  var denominator = 1;
                  for (var j = 0; j < s; j++) {
                    if (i4 !== j) {
                      denominator = field.multiply(denominator, GenericGF_1.addOrSubtractGF(1, field.multiply(errorLocations[j], xiInverse)));
                    }
                  }
                  result[i4] = field.multiply(errorEvaluator.evaluateAt(xiInverse), field.inverse(denominator));
                  if (field.generatorBase !== 0) {
                    result[i4] = field.multiply(result[i4], xiInverse);
                  }
                }
                return result;
              }
              function decode4(bytes, twoS) {
                var outputBytes = new Uint8ClampedArray(bytes.length);
                outputBytes.set(bytes);
                var field = new GenericGF_1.default(285, 256, 0);
                var poly = new GenericGFPoly_1.default(field, outputBytes);
                var syndromeCoefficients = new Uint8ClampedArray(twoS);
                var error2 = false;
                for (var s = 0; s < twoS; s++) {
                  var evaluation = poly.evaluateAt(field.exp(s + field.generatorBase));
                  syndromeCoefficients[syndromeCoefficients.length - 1 - s] = evaluation;
                  if (evaluation !== 0) {
                    error2 = true;
                  }
                }
                if (!error2) {
                  return outputBytes;
                }
                var syndrome = new GenericGFPoly_1.default(field, syndromeCoefficients);
                var sigmaOmega = runEuclideanAlgorithm(field, field.buildMonomial(twoS, 1), syndrome, twoS);
                if (sigmaOmega === null) {
                  return null;
                }
                var errorLocations = findErrorLocations(field, sigmaOmega[0]);
                if (errorLocations == null) {
                  return null;
                }
                var errorMagnitudes = findErrorMagnitudes(field, sigmaOmega[1], errorLocations);
                for (var i4 = 0; i4 < errorLocations.length; i4++) {
                  var position = outputBytes.length - 1 - field.log(errorLocations[i4]);
                  if (position < 0) {
                    return null;
                  }
                  outputBytes[position] = GenericGF_1.addOrSubtractGF(outputBytes[position], errorMagnitudes[i4]);
                }
                return outputBytes;
              }
              exports2.decode = decode4;
            }),
            /* 10 */
            /***/
            (function(module2, exports2, __webpack_require__) {
              "use strict";
              Object.defineProperty(exports2, "__esModule", { value: true });
              exports2.VERSIONS = [
                {
                  infoBits: null,
                  versionNumber: 1,
                  alignmentPatternCenters: [],
                  errorCorrectionLevels: [
                    {
                      ecCodewordsPerBlock: 7,
                      ecBlocks: [{ numBlocks: 1, dataCodewordsPerBlock: 19 }]
                    },
                    {
                      ecCodewordsPerBlock: 10,
                      ecBlocks: [{ numBlocks: 1, dataCodewordsPerBlock: 16 }]
                    },
                    {
                      ecCodewordsPerBlock: 13,
                      ecBlocks: [{ numBlocks: 1, dataCodewordsPerBlock: 13 }]
                    },
                    {
                      ecCodewordsPerBlock: 17,
                      ecBlocks: [{ numBlocks: 1, dataCodewordsPerBlock: 9 }]
                    }
                  ]
                },
                {
                  infoBits: null,
                  versionNumber: 2,
                  alignmentPatternCenters: [6, 18],
                  errorCorrectionLevels: [
                    {
                      ecCodewordsPerBlock: 10,
                      ecBlocks: [{ numBlocks: 1, dataCodewordsPerBlock: 34 }]
                    },
                    {
                      ecCodewordsPerBlock: 16,
                      ecBlocks: [{ numBlocks: 1, dataCodewordsPerBlock: 28 }]
                    },
                    {
                      ecCodewordsPerBlock: 22,
                      ecBlocks: [{ numBlocks: 1, dataCodewordsPerBlock: 22 }]
                    },
                    {
                      ecCodewordsPerBlock: 28,
                      ecBlocks: [{ numBlocks: 1, dataCodewordsPerBlock: 16 }]
                    }
                  ]
                },
                {
                  infoBits: null,
                  versionNumber: 3,
                  alignmentPatternCenters: [6, 22],
                  errorCorrectionLevels: [
                    {
                      ecCodewordsPerBlock: 15,
                      ecBlocks: [{ numBlocks: 1, dataCodewordsPerBlock: 55 }]
                    },
                    {
                      ecCodewordsPerBlock: 26,
                      ecBlocks: [{ numBlocks: 1, dataCodewordsPerBlock: 44 }]
                    },
                    {
                      ecCodewordsPerBlock: 18,
                      ecBlocks: [{ numBlocks: 2, dataCodewordsPerBlock: 17 }]
                    },
                    {
                      ecCodewordsPerBlock: 22,
                      ecBlocks: [{ numBlocks: 2, dataCodewordsPerBlock: 13 }]
                    }
                  ]
                },
                {
                  infoBits: null,
                  versionNumber: 4,
                  alignmentPatternCenters: [6, 26],
                  errorCorrectionLevels: [
                    {
                      ecCodewordsPerBlock: 20,
                      ecBlocks: [{ numBlocks: 1, dataCodewordsPerBlock: 80 }]
                    },
                    {
                      ecCodewordsPerBlock: 18,
                      ecBlocks: [{ numBlocks: 2, dataCodewordsPerBlock: 32 }]
                    },
                    {
                      ecCodewordsPerBlock: 26,
                      ecBlocks: [{ numBlocks: 2, dataCodewordsPerBlock: 24 }]
                    },
                    {
                      ecCodewordsPerBlock: 16,
                      ecBlocks: [{ numBlocks: 4, dataCodewordsPerBlock: 9 }]
                    }
                  ]
                },
                {
                  infoBits: null,
                  versionNumber: 5,
                  alignmentPatternCenters: [6, 30],
                  errorCorrectionLevels: [
                    {
                      ecCodewordsPerBlock: 26,
                      ecBlocks: [{ numBlocks: 1, dataCodewordsPerBlock: 108 }]
                    },
                    {
                      ecCodewordsPerBlock: 24,
                      ecBlocks: [{ numBlocks: 2, dataCodewordsPerBlock: 43 }]
                    },
                    {
                      ecCodewordsPerBlock: 18,
                      ecBlocks: [
                        { numBlocks: 2, dataCodewordsPerBlock: 15 },
                        { numBlocks: 2, dataCodewordsPerBlock: 16 }
                      ]
                    },
                    {
                      ecCodewordsPerBlock: 22,
                      ecBlocks: [
                        { numBlocks: 2, dataCodewordsPerBlock: 11 },
                        { numBlocks: 2, dataCodewordsPerBlock: 12 }
                      ]
                    }
                  ]
                },
                {
                  infoBits: null,
                  versionNumber: 6,
                  alignmentPatternCenters: [6, 34],
                  errorCorrectionLevels: [
                    {
                      ecCodewordsPerBlock: 18,
                      ecBlocks: [{ numBlocks: 2, dataCodewordsPerBlock: 68 }]
                    },
                    {
                      ecCodewordsPerBlock: 16,
                      ecBlocks: [{ numBlocks: 4, dataCodewordsPerBlock: 27 }]
                    },
                    {
                      ecCodewordsPerBlock: 24,
                      ecBlocks: [{ numBlocks: 4, dataCodewordsPerBlock: 19 }]
                    },
                    {
                      ecCodewordsPerBlock: 28,
                      ecBlocks: [{ numBlocks: 4, dataCodewordsPerBlock: 15 }]
                    }
                  ]
                },
                {
                  infoBits: 31892,
                  versionNumber: 7,
                  alignmentPatternCenters: [6, 22, 38],
                  errorCorrectionLevels: [
                    {
                      ecCodewordsPerBlock: 20,
                      ecBlocks: [{ numBlocks: 2, dataCodewordsPerBlock: 78 }]
                    },
                    {
                      ecCodewordsPerBlock: 18,
                      ecBlocks: [{ numBlocks: 4, dataCodewordsPerBlock: 31 }]
                    },
                    {
                      ecCodewordsPerBlock: 18,
                      ecBlocks: [
                        { numBlocks: 2, dataCodewordsPerBlock: 14 },
                        { numBlocks: 4, dataCodewordsPerBlock: 15 }
                      ]
                    },
                    {
                      ecCodewordsPerBlock: 26,
                      ecBlocks: [
                        { numBlocks: 4, dataCodewordsPerBlock: 13 },
                        { numBlocks: 1, dataCodewordsPerBlock: 14 }
                      ]
                    }
                  ]
                },
                {
                  infoBits: 34236,
                  versionNumber: 8,
                  alignmentPatternCenters: [6, 24, 42],
                  errorCorrectionLevels: [
                    {
                      ecCodewordsPerBlock: 24,
                      ecBlocks: [{ numBlocks: 2, dataCodewordsPerBlock: 97 }]
                    },
                    {
                      ecCodewordsPerBlock: 22,
                      ecBlocks: [
                        { numBlocks: 2, dataCodewordsPerBlock: 38 },
                        { numBlocks: 2, dataCodewordsPerBlock: 39 }
                      ]
                    },
                    {
                      ecCodewordsPerBlock: 22,
                      ecBlocks: [
                        { numBlocks: 4, dataCodewordsPerBlock: 18 },
                        { numBlocks: 2, dataCodewordsPerBlock: 19 }
                      ]
                    },
                    {
                      ecCodewordsPerBlock: 26,
                      ecBlocks: [
                        { numBlocks: 4, dataCodewordsPerBlock: 14 },
                        { numBlocks: 2, dataCodewordsPerBlock: 15 }
                      ]
                    }
                  ]
                },
                {
                  infoBits: 39577,
                  versionNumber: 9,
                  alignmentPatternCenters: [6, 26, 46],
                  errorCorrectionLevels: [
                    {
                      ecCodewordsPerBlock: 30,
                      ecBlocks: [{ numBlocks: 2, dataCodewordsPerBlock: 116 }]
                    },
                    {
                      ecCodewordsPerBlock: 22,
                      ecBlocks: [
                        { numBlocks: 3, dataCodewordsPerBlock: 36 },
                        { numBlocks: 2, dataCodewordsPerBlock: 37 }
                      ]
                    },
                    {
                      ecCodewordsPerBlock: 20,
                      ecBlocks: [
                        { numBlocks: 4, dataCodewordsPerBlock: 16 },
                        { numBlocks: 4, dataCodewordsPerBlock: 17 }
                      ]
                    },
                    {
                      ecCodewordsPerBlock: 24,
                      ecBlocks: [
                        { numBlocks: 4, dataCodewordsPerBlock: 12 },
                        { numBlocks: 4, dataCodewordsPerBlock: 13 }
                      ]
                    }
                  ]
                },
                {
                  infoBits: 42195,
                  versionNumber: 10,
                  alignmentPatternCenters: [6, 28, 50],
                  errorCorrectionLevels: [
                    {
                      ecCodewordsPerBlock: 18,
                      ecBlocks: [
                        { numBlocks: 2, dataCodewordsPerBlock: 68 },
                        { numBlocks: 2, dataCodewordsPerBlock: 69 }
                      ]
                    },
                    {
                      ecCodewordsPerBlock: 26,
                      ecBlocks: [
                        { numBlocks: 4, dataCodewordsPerBlock: 43 },
                        { numBlocks: 1, dataCodewordsPerBlock: 44 }
                      ]
                    },
                    {
                      ecCodewordsPerBlock: 24,
                      ecBlocks: [
                        { numBlocks: 6, dataCodewordsPerBlock: 19 },
                        { numBlocks: 2, dataCodewordsPerBlock: 20 }
                      ]
                    },
                    {
                      ecCodewordsPerBlock: 28,
                      ecBlocks: [
                        { numBlocks: 6, dataCodewordsPerBlock: 15 },
                        { numBlocks: 2, dataCodewordsPerBlock: 16 }
                      ]
                    }
                  ]
                },
                {
                  infoBits: 48118,
                  versionNumber: 11,
                  alignmentPatternCenters: [6, 30, 54],
                  errorCorrectionLevels: [
                    {
                      ecCodewordsPerBlock: 20,
                      ecBlocks: [{ numBlocks: 4, dataCodewordsPerBlock: 81 }]
                    },
                    {
                      ecCodewordsPerBlock: 30,
                      ecBlocks: [
                        { numBlocks: 1, dataCodewordsPerBlock: 50 },
                        { numBlocks: 4, dataCodewordsPerBlock: 51 }
                      ]
                    },
                    {
                      ecCodewordsPerBlock: 28,
                      ecBlocks: [
                        { numBlocks: 4, dataCodewordsPerBlock: 22 },
                        { numBlocks: 4, dataCodewordsPerBlock: 23 }
                      ]
                    },
                    {
                      ecCodewordsPerBlock: 24,
                      ecBlocks: [
                        { numBlocks: 3, dataCodewordsPerBlock: 12 },
                        { numBlocks: 8, dataCodewordsPerBlock: 13 }
                      ]
                    }
                  ]
                },
                {
                  infoBits: 51042,
                  versionNumber: 12,
                  alignmentPatternCenters: [6, 32, 58],
                  errorCorrectionLevels: [
                    {
                      ecCodewordsPerBlock: 24,
                      ecBlocks: [
                        { numBlocks: 2, dataCodewordsPerBlock: 92 },
                        { numBlocks: 2, dataCodewordsPerBlock: 93 }
                      ]
                    },
                    {
                      ecCodewordsPerBlock: 22,
                      ecBlocks: [
                        { numBlocks: 6, dataCodewordsPerBlock: 36 },
                        { numBlocks: 2, dataCodewordsPerBlock: 37 }
                      ]
                    },
                    {
                      ecCodewordsPerBlock: 26,
                      ecBlocks: [
                        { numBlocks: 4, dataCodewordsPerBlock: 20 },
                        { numBlocks: 6, dataCodewordsPerBlock: 21 }
                      ]
                    },
                    {
                      ecCodewordsPerBlock: 28,
                      ecBlocks: [
                        { numBlocks: 7, dataCodewordsPerBlock: 14 },
                        { numBlocks: 4, dataCodewordsPerBlock: 15 }
                      ]
                    }
                  ]
                },
                {
                  infoBits: 55367,
                  versionNumber: 13,
                  alignmentPatternCenters: [6, 34, 62],
                  errorCorrectionLevels: [
                    {
                      ecCodewordsPerBlock: 26,
                      ecBlocks: [{ numBlocks: 4, dataCodewordsPerBlock: 107 }]
                    },
                    {
                      ecCodewordsPerBlock: 22,
                      ecBlocks: [
                        { numBlocks: 8, dataCodewordsPerBlock: 37 },
                        { numBlocks: 1, dataCodewordsPerBlock: 38 }
                      ]
                    },
                    {
                      ecCodewordsPerBlock: 24,
                      ecBlocks: [
                        { numBlocks: 8, dataCodewordsPerBlock: 20 },
                        { numBlocks: 4, dataCodewordsPerBlock: 21 }
                      ]
                    },
                    {
                      ecCodewordsPerBlock: 22,
                      ecBlocks: [
                        { numBlocks: 12, dataCodewordsPerBlock: 11 },
                        { numBlocks: 4, dataCodewordsPerBlock: 12 }
                      ]
                    }
                  ]
                },
                {
                  infoBits: 58893,
                  versionNumber: 14,
                  alignmentPatternCenters: [6, 26, 46, 66],
                  errorCorrectionLevels: [
                    {
                      ecCodewordsPerBlock: 30,
                      ecBlocks: [
                        { numBlocks: 3, dataCodewordsPerBlock: 115 },
                        { numBlocks: 1, dataCodewordsPerBlock: 116 }
                      ]
                    },
                    {
                      ecCodewordsPerBlock: 24,
                      ecBlocks: [
                        { numBlocks: 4, dataCodewordsPerBlock: 40 },
                        { numBlocks: 5, dataCodewordsPerBlock: 41 }
                      ]
                    },
                    {
                      ecCodewordsPerBlock: 20,
                      ecBlocks: [
                        { numBlocks: 11, dataCodewordsPerBlock: 16 },
                        { numBlocks: 5, dataCodewordsPerBlock: 17 }
                      ]
                    },
                    {
                      ecCodewordsPerBlock: 24,
                      ecBlocks: [
                        { numBlocks: 11, dataCodewordsPerBlock: 12 },
                        { numBlocks: 5, dataCodewordsPerBlock: 13 }
                      ]
                    }
                  ]
                },
                {
                  infoBits: 63784,
                  versionNumber: 15,
                  alignmentPatternCenters: [6, 26, 48, 70],
                  errorCorrectionLevels: [
                    {
                      ecCodewordsPerBlock: 22,
                      ecBlocks: [
                        { numBlocks: 5, dataCodewordsPerBlock: 87 },
                        { numBlocks: 1, dataCodewordsPerBlock: 88 }
                      ]
                    },
                    {
                      ecCodewordsPerBlock: 24,
                      ecBlocks: [
                        { numBlocks: 5, dataCodewordsPerBlock: 41 },
                        { numBlocks: 5, dataCodewordsPerBlock: 42 }
                      ]
                    },
                    {
                      ecCodewordsPerBlock: 30,
                      ecBlocks: [
                        { numBlocks: 5, dataCodewordsPerBlock: 24 },
                        { numBlocks: 7, dataCodewordsPerBlock: 25 }
                      ]
                    },
                    {
                      ecCodewordsPerBlock: 24,
                      ecBlocks: [
                        { numBlocks: 11, dataCodewordsPerBlock: 12 },
                        { numBlocks: 7, dataCodewordsPerBlock: 13 }
                      ]
                    }
                  ]
                },
                {
                  infoBits: 68472,
                  versionNumber: 16,
                  alignmentPatternCenters: [6, 26, 50, 74],
                  errorCorrectionLevels: [
                    {
                      ecCodewordsPerBlock: 24,
                      ecBlocks: [
                        { numBlocks: 5, dataCodewordsPerBlock: 98 },
                        { numBlocks: 1, dataCodewordsPerBlock: 99 }
                      ]
                    },
                    {
                      ecCodewordsPerBlock: 28,
                      ecBlocks: [
                        { numBlocks: 7, dataCodewordsPerBlock: 45 },
                        { numBlocks: 3, dataCodewordsPerBlock: 46 }
                      ]
                    },
                    {
                      ecCodewordsPerBlock: 24,
                      ecBlocks: [
                        { numBlocks: 15, dataCodewordsPerBlock: 19 },
                        { numBlocks: 2, dataCodewordsPerBlock: 20 }
                      ]
                    },
                    {
                      ecCodewordsPerBlock: 30,
                      ecBlocks: [
                        { numBlocks: 3, dataCodewordsPerBlock: 15 },
                        { numBlocks: 13, dataCodewordsPerBlock: 16 }
                      ]
                    }
                  ]
                },
                {
                  infoBits: 70749,
                  versionNumber: 17,
                  alignmentPatternCenters: [6, 30, 54, 78],
                  errorCorrectionLevels: [
                    {
                      ecCodewordsPerBlock: 28,
                      ecBlocks: [
                        { numBlocks: 1, dataCodewordsPerBlock: 107 },
                        { numBlocks: 5, dataCodewordsPerBlock: 108 }
                      ]
                    },
                    {
                      ecCodewordsPerBlock: 28,
                      ecBlocks: [
                        { numBlocks: 10, dataCodewordsPerBlock: 46 },
                        { numBlocks: 1, dataCodewordsPerBlock: 47 }
                      ]
                    },
                    {
                      ecCodewordsPerBlock: 28,
                      ecBlocks: [
                        { numBlocks: 1, dataCodewordsPerBlock: 22 },
                        { numBlocks: 15, dataCodewordsPerBlock: 23 }
                      ]
                    },
                    {
                      ecCodewordsPerBlock: 28,
                      ecBlocks: [
                        { numBlocks: 2, dataCodewordsPerBlock: 14 },
                        { numBlocks: 17, dataCodewordsPerBlock: 15 }
                      ]
                    }
                  ]
                },
                {
                  infoBits: 76311,
                  versionNumber: 18,
                  alignmentPatternCenters: [6, 30, 56, 82],
                  errorCorrectionLevels: [
                    {
                      ecCodewordsPerBlock: 30,
                      ecBlocks: [
                        { numBlocks: 5, dataCodewordsPerBlock: 120 },
                        { numBlocks: 1, dataCodewordsPerBlock: 121 }
                      ]
                    },
                    {
                      ecCodewordsPerBlock: 26,
                      ecBlocks: [
                        { numBlocks: 9, dataCodewordsPerBlock: 43 },
                        { numBlocks: 4, dataCodewordsPerBlock: 44 }
                      ]
                    },
                    {
                      ecCodewordsPerBlock: 28,
                      ecBlocks: [
                        { numBlocks: 17, dataCodewordsPerBlock: 22 },
                        { numBlocks: 1, dataCodewordsPerBlock: 23 }
                      ]
                    },
                    {
                      ecCodewordsPerBlock: 28,
                      ecBlocks: [
                        { numBlocks: 2, dataCodewordsPerBlock: 14 },
                        { numBlocks: 19, dataCodewordsPerBlock: 15 }
                      ]
                    }
                  ]
                },
                {
                  infoBits: 79154,
                  versionNumber: 19,
                  alignmentPatternCenters: [6, 30, 58, 86],
                  errorCorrectionLevels: [
                    {
                      ecCodewordsPerBlock: 28,
                      ecBlocks: [
                        { numBlocks: 3, dataCodewordsPerBlock: 113 },
                        { numBlocks: 4, dataCodewordsPerBlock: 114 }
                      ]
                    },
                    {
                      ecCodewordsPerBlock: 26,
                      ecBlocks: [
                        { numBlocks: 3, dataCodewordsPerBlock: 44 },
                        { numBlocks: 11, dataCodewordsPerBlock: 45 }
                      ]
                    },
                    {
                      ecCodewordsPerBlock: 26,
                      ecBlocks: [
                        { numBlocks: 17, dataCodewordsPerBlock: 21 },
                        { numBlocks: 4, dataCodewordsPerBlock: 22 }
                      ]
                    },
                    {
                      ecCodewordsPerBlock: 26,
                      ecBlocks: [
                        { numBlocks: 9, dataCodewordsPerBlock: 13 },
                        { numBlocks: 16, dataCodewordsPerBlock: 14 }
                      ]
                    }
                  ]
                },
                {
                  infoBits: 84390,
                  versionNumber: 20,
                  alignmentPatternCenters: [6, 34, 62, 90],
                  errorCorrectionLevels: [
                    {
                      ecCodewordsPerBlock: 28,
                      ecBlocks: [
                        { numBlocks: 3, dataCodewordsPerBlock: 107 },
                        { numBlocks: 5, dataCodewordsPerBlock: 108 }
                      ]
                    },
                    {
                      ecCodewordsPerBlock: 26,
                      ecBlocks: [
                        { numBlocks: 3, dataCodewordsPerBlock: 41 },
                        { numBlocks: 13, dataCodewordsPerBlock: 42 }
                      ]
                    },
                    {
                      ecCodewordsPerBlock: 30,
                      ecBlocks: [
                        { numBlocks: 15, dataCodewordsPerBlock: 24 },
                        { numBlocks: 5, dataCodewordsPerBlock: 25 }
                      ]
                    },
                    {
                      ecCodewordsPerBlock: 28,
                      ecBlocks: [
                        { numBlocks: 15, dataCodewordsPerBlock: 15 },
                        { numBlocks: 10, dataCodewordsPerBlock: 16 }
                      ]
                    }
                  ]
                },
                {
                  infoBits: 87683,
                  versionNumber: 21,
                  alignmentPatternCenters: [6, 28, 50, 72, 94],
                  errorCorrectionLevels: [
                    {
                      ecCodewordsPerBlock: 28,
                      ecBlocks: [
                        { numBlocks: 4, dataCodewordsPerBlock: 116 },
                        { numBlocks: 4, dataCodewordsPerBlock: 117 }
                      ]
                    },
                    {
                      ecCodewordsPerBlock: 26,
                      ecBlocks: [{ numBlocks: 17, dataCodewordsPerBlock: 42 }]
                    },
                    {
                      ecCodewordsPerBlock: 28,
                      ecBlocks: [
                        { numBlocks: 17, dataCodewordsPerBlock: 22 },
                        { numBlocks: 6, dataCodewordsPerBlock: 23 }
                      ]
                    },
                    {
                      ecCodewordsPerBlock: 30,
                      ecBlocks: [
                        { numBlocks: 19, dataCodewordsPerBlock: 16 },
                        { numBlocks: 6, dataCodewordsPerBlock: 17 }
                      ]
                    }
                  ]
                },
                {
                  infoBits: 92361,
                  versionNumber: 22,
                  alignmentPatternCenters: [6, 26, 50, 74, 98],
                  errorCorrectionLevels: [
                    {
                      ecCodewordsPerBlock: 28,
                      ecBlocks: [
                        { numBlocks: 2, dataCodewordsPerBlock: 111 },
                        { numBlocks: 7, dataCodewordsPerBlock: 112 }
                      ]
                    },
                    {
                      ecCodewordsPerBlock: 28,
                      ecBlocks: [{ numBlocks: 17, dataCodewordsPerBlock: 46 }]
                    },
                    {
                      ecCodewordsPerBlock: 30,
                      ecBlocks: [
                        { numBlocks: 7, dataCodewordsPerBlock: 24 },
                        { numBlocks: 16, dataCodewordsPerBlock: 25 }
                      ]
                    },
                    {
                      ecCodewordsPerBlock: 24,
                      ecBlocks: [{ numBlocks: 34, dataCodewordsPerBlock: 13 }]
                    }
                  ]
                },
                {
                  infoBits: 96236,
                  versionNumber: 23,
                  alignmentPatternCenters: [6, 30, 54, 74, 102],
                  errorCorrectionLevels: [
                    {
                      ecCodewordsPerBlock: 30,
                      ecBlocks: [
                        { numBlocks: 4, dataCodewordsPerBlock: 121 },
                        { numBlocks: 5, dataCodewordsPerBlock: 122 }
                      ]
                    },
                    {
                      ecCodewordsPerBlock: 28,
                      ecBlocks: [
                        { numBlocks: 4, dataCodewordsPerBlock: 47 },
                        { numBlocks: 14, dataCodewordsPerBlock: 48 }
                      ]
                    },
                    {
                      ecCodewordsPerBlock: 30,
                      ecBlocks: [
                        { numBlocks: 11, dataCodewordsPerBlock: 24 },
                        { numBlocks: 14, dataCodewordsPerBlock: 25 }
                      ]
                    },
                    {
                      ecCodewordsPerBlock: 30,
                      ecBlocks: [
                        { numBlocks: 16, dataCodewordsPerBlock: 15 },
                        { numBlocks: 14, dataCodewordsPerBlock: 16 }
                      ]
                    }
                  ]
                },
                {
                  infoBits: 102084,
                  versionNumber: 24,
                  alignmentPatternCenters: [6, 28, 54, 80, 106],
                  errorCorrectionLevels: [
                    {
                      ecCodewordsPerBlock: 30,
                      ecBlocks: [
                        { numBlocks: 6, dataCodewordsPerBlock: 117 },
                        { numBlocks: 4, dataCodewordsPerBlock: 118 }
                      ]
                    },
                    {
                      ecCodewordsPerBlock: 28,
                      ecBlocks: [
                        { numBlocks: 6, dataCodewordsPerBlock: 45 },
                        { numBlocks: 14, dataCodewordsPerBlock: 46 }
                      ]
                    },
                    {
                      ecCodewordsPerBlock: 30,
                      ecBlocks: [
                        { numBlocks: 11, dataCodewordsPerBlock: 24 },
                        { numBlocks: 16, dataCodewordsPerBlock: 25 }
                      ]
                    },
                    {
                      ecCodewordsPerBlock: 30,
                      ecBlocks: [
                        { numBlocks: 30, dataCodewordsPerBlock: 16 },
                        { numBlocks: 2, dataCodewordsPerBlock: 17 }
                      ]
                    }
                  ]
                },
                {
                  infoBits: 102881,
                  versionNumber: 25,
                  alignmentPatternCenters: [6, 32, 58, 84, 110],
                  errorCorrectionLevels: [
                    {
                      ecCodewordsPerBlock: 26,
                      ecBlocks: [
                        { numBlocks: 8, dataCodewordsPerBlock: 106 },
                        { numBlocks: 4, dataCodewordsPerBlock: 107 }
                      ]
                    },
                    {
                      ecCodewordsPerBlock: 28,
                      ecBlocks: [
                        { numBlocks: 8, dataCodewordsPerBlock: 47 },
                        { numBlocks: 13, dataCodewordsPerBlock: 48 }
                      ]
                    },
                    {
                      ecCodewordsPerBlock: 30,
                      ecBlocks: [
                        { numBlocks: 7, dataCodewordsPerBlock: 24 },
                        { numBlocks: 22, dataCodewordsPerBlock: 25 }
                      ]
                    },
                    {
                      ecCodewordsPerBlock: 30,
                      ecBlocks: [
                        { numBlocks: 22, dataCodewordsPerBlock: 15 },
                        { numBlocks: 13, dataCodewordsPerBlock: 16 }
                      ]
                    }
                  ]
                },
                {
                  infoBits: 110507,
                  versionNumber: 26,
                  alignmentPatternCenters: [6, 30, 58, 86, 114],
                  errorCorrectionLevels: [
                    {
                      ecCodewordsPerBlock: 28,
                      ecBlocks: [
                        { numBlocks: 10, dataCodewordsPerBlock: 114 },
                        { numBlocks: 2, dataCodewordsPerBlock: 115 }
                      ]
                    },
                    {
                      ecCodewordsPerBlock: 28,
                      ecBlocks: [
                        { numBlocks: 19, dataCodewordsPerBlock: 46 },
                        { numBlocks: 4, dataCodewordsPerBlock: 47 }
                      ]
                    },
                    {
                      ecCodewordsPerBlock: 28,
                      ecBlocks: [
                        { numBlocks: 28, dataCodewordsPerBlock: 22 },
                        { numBlocks: 6, dataCodewordsPerBlock: 23 }
                      ]
                    },
                    {
                      ecCodewordsPerBlock: 30,
                      ecBlocks: [
                        { numBlocks: 33, dataCodewordsPerBlock: 16 },
                        { numBlocks: 4, dataCodewordsPerBlock: 17 }
                      ]
                    }
                  ]
                },
                {
                  infoBits: 110734,
                  versionNumber: 27,
                  alignmentPatternCenters: [6, 34, 62, 90, 118],
                  errorCorrectionLevels: [
                    {
                      ecCodewordsPerBlock: 30,
                      ecBlocks: [
                        { numBlocks: 8, dataCodewordsPerBlock: 122 },
                        { numBlocks: 4, dataCodewordsPerBlock: 123 }
                      ]
                    },
                    {
                      ecCodewordsPerBlock: 28,
                      ecBlocks: [
                        { numBlocks: 22, dataCodewordsPerBlock: 45 },
                        { numBlocks: 3, dataCodewordsPerBlock: 46 }
                      ]
                    },
                    {
                      ecCodewordsPerBlock: 30,
                      ecBlocks: [
                        { numBlocks: 8, dataCodewordsPerBlock: 23 },
                        { numBlocks: 26, dataCodewordsPerBlock: 24 }
                      ]
                    },
                    {
                      ecCodewordsPerBlock: 30,
                      ecBlocks: [
                        { numBlocks: 12, dataCodewordsPerBlock: 15 },
                        { numBlocks: 28, dataCodewordsPerBlock: 16 }
                      ]
                    }
                  ]
                },
                {
                  infoBits: 117786,
                  versionNumber: 28,
                  alignmentPatternCenters: [6, 26, 50, 74, 98, 122],
                  errorCorrectionLevels: [
                    {
                      ecCodewordsPerBlock: 30,
                      ecBlocks: [
                        { numBlocks: 3, dataCodewordsPerBlock: 117 },
                        { numBlocks: 10, dataCodewordsPerBlock: 118 }
                      ]
                    },
                    {
                      ecCodewordsPerBlock: 28,
                      ecBlocks: [
                        { numBlocks: 3, dataCodewordsPerBlock: 45 },
                        { numBlocks: 23, dataCodewordsPerBlock: 46 }
                      ]
                    },
                    {
                      ecCodewordsPerBlock: 30,
                      ecBlocks: [
                        { numBlocks: 4, dataCodewordsPerBlock: 24 },
                        { numBlocks: 31, dataCodewordsPerBlock: 25 }
                      ]
                    },
                    {
                      ecCodewordsPerBlock: 30,
                      ecBlocks: [
                        { numBlocks: 11, dataCodewordsPerBlock: 15 },
                        { numBlocks: 31, dataCodewordsPerBlock: 16 }
                      ]
                    }
                  ]
                },
                {
                  infoBits: 119615,
                  versionNumber: 29,
                  alignmentPatternCenters: [6, 30, 54, 78, 102, 126],
                  errorCorrectionLevels: [
                    {
                      ecCodewordsPerBlock: 30,
                      ecBlocks: [
                        { numBlocks: 7, dataCodewordsPerBlock: 116 },
                        { numBlocks: 7, dataCodewordsPerBlock: 117 }
                      ]
                    },
                    {
                      ecCodewordsPerBlock: 28,
                      ecBlocks: [
                        { numBlocks: 21, dataCodewordsPerBlock: 45 },
                        { numBlocks: 7, dataCodewordsPerBlock: 46 }
                      ]
                    },
                    {
                      ecCodewordsPerBlock: 30,
                      ecBlocks: [
                        { numBlocks: 1, dataCodewordsPerBlock: 23 },
                        { numBlocks: 37, dataCodewordsPerBlock: 24 }
                      ]
                    },
                    {
                      ecCodewordsPerBlock: 30,
                      ecBlocks: [
                        { numBlocks: 19, dataCodewordsPerBlock: 15 },
                        { numBlocks: 26, dataCodewordsPerBlock: 16 }
                      ]
                    }
                  ]
                },
                {
                  infoBits: 126325,
                  versionNumber: 30,
                  alignmentPatternCenters: [6, 26, 52, 78, 104, 130],
                  errorCorrectionLevels: [
                    {
                      ecCodewordsPerBlock: 30,
                      ecBlocks: [
                        { numBlocks: 5, dataCodewordsPerBlock: 115 },
                        { numBlocks: 10, dataCodewordsPerBlock: 116 }
                      ]
                    },
                    {
                      ecCodewordsPerBlock: 28,
                      ecBlocks: [
                        { numBlocks: 19, dataCodewordsPerBlock: 47 },
                        { numBlocks: 10, dataCodewordsPerBlock: 48 }
                      ]
                    },
                    {
                      ecCodewordsPerBlock: 30,
                      ecBlocks: [
                        { numBlocks: 15, dataCodewordsPerBlock: 24 },
                        { numBlocks: 25, dataCodewordsPerBlock: 25 }
                      ]
                    },
                    {
                      ecCodewordsPerBlock: 30,
                      ecBlocks: [
                        { numBlocks: 23, dataCodewordsPerBlock: 15 },
                        { numBlocks: 25, dataCodewordsPerBlock: 16 }
                      ]
                    }
                  ]
                },
                {
                  infoBits: 127568,
                  versionNumber: 31,
                  alignmentPatternCenters: [6, 30, 56, 82, 108, 134],
                  errorCorrectionLevels: [
                    {
                      ecCodewordsPerBlock: 30,
                      ecBlocks: [
                        { numBlocks: 13, dataCodewordsPerBlock: 115 },
                        { numBlocks: 3, dataCodewordsPerBlock: 116 }
                      ]
                    },
                    {
                      ecCodewordsPerBlock: 28,
                      ecBlocks: [
                        { numBlocks: 2, dataCodewordsPerBlock: 46 },
                        { numBlocks: 29, dataCodewordsPerBlock: 47 }
                      ]
                    },
                    {
                      ecCodewordsPerBlock: 30,
                      ecBlocks: [
                        { numBlocks: 42, dataCodewordsPerBlock: 24 },
                        { numBlocks: 1, dataCodewordsPerBlock: 25 }
                      ]
                    },
                    {
                      ecCodewordsPerBlock: 30,
                      ecBlocks: [
                        { numBlocks: 23, dataCodewordsPerBlock: 15 },
                        { numBlocks: 28, dataCodewordsPerBlock: 16 }
                      ]
                    }
                  ]
                },
                {
                  infoBits: 133589,
                  versionNumber: 32,
                  alignmentPatternCenters: [6, 34, 60, 86, 112, 138],
                  errorCorrectionLevels: [
                    {
                      ecCodewordsPerBlock: 30,
                      ecBlocks: [{ numBlocks: 17, dataCodewordsPerBlock: 115 }]
                    },
                    {
                      ecCodewordsPerBlock: 28,
                      ecBlocks: [
                        { numBlocks: 10, dataCodewordsPerBlock: 46 },
                        { numBlocks: 23, dataCodewordsPerBlock: 47 }
                      ]
                    },
                    {
                      ecCodewordsPerBlock: 30,
                      ecBlocks: [
                        { numBlocks: 10, dataCodewordsPerBlock: 24 },
                        { numBlocks: 35, dataCodewordsPerBlock: 25 }
                      ]
                    },
                    {
                      ecCodewordsPerBlock: 30,
                      ecBlocks: [
                        { numBlocks: 19, dataCodewordsPerBlock: 15 },
                        { numBlocks: 35, dataCodewordsPerBlock: 16 }
                      ]
                    }
                  ]
                },
                {
                  infoBits: 136944,
                  versionNumber: 33,
                  alignmentPatternCenters: [6, 30, 58, 86, 114, 142],
                  errorCorrectionLevels: [
                    {
                      ecCodewordsPerBlock: 30,
                      ecBlocks: [
                        { numBlocks: 17, dataCodewordsPerBlock: 115 },
                        { numBlocks: 1, dataCodewordsPerBlock: 116 }
                      ]
                    },
                    {
                      ecCodewordsPerBlock: 28,
                      ecBlocks: [
                        { numBlocks: 14, dataCodewordsPerBlock: 46 },
                        { numBlocks: 21, dataCodewordsPerBlock: 47 }
                      ]
                    },
                    {
                      ecCodewordsPerBlock: 30,
                      ecBlocks: [
                        { numBlocks: 29, dataCodewordsPerBlock: 24 },
                        { numBlocks: 19, dataCodewordsPerBlock: 25 }
                      ]
                    },
                    {
                      ecCodewordsPerBlock: 30,
                      ecBlocks: [
                        { numBlocks: 11, dataCodewordsPerBlock: 15 },
                        { numBlocks: 46, dataCodewordsPerBlock: 16 }
                      ]
                    }
                  ]
                },
                {
                  infoBits: 141498,
                  versionNumber: 34,
                  alignmentPatternCenters: [6, 34, 62, 90, 118, 146],
                  errorCorrectionLevels: [
                    {
                      ecCodewordsPerBlock: 30,
                      ecBlocks: [
                        { numBlocks: 13, dataCodewordsPerBlock: 115 },
                        { numBlocks: 6, dataCodewordsPerBlock: 116 }
                      ]
                    },
                    {
                      ecCodewordsPerBlock: 28,
                      ecBlocks: [
                        { numBlocks: 14, dataCodewordsPerBlock: 46 },
                        { numBlocks: 23, dataCodewordsPerBlock: 47 }
                      ]
                    },
                    {
                      ecCodewordsPerBlock: 30,
                      ecBlocks: [
                        { numBlocks: 44, dataCodewordsPerBlock: 24 },
                        { numBlocks: 7, dataCodewordsPerBlock: 25 }
                      ]
                    },
                    {
                      ecCodewordsPerBlock: 30,
                      ecBlocks: [
                        { numBlocks: 59, dataCodewordsPerBlock: 16 },
                        { numBlocks: 1, dataCodewordsPerBlock: 17 }
                      ]
                    }
                  ]
                },
                {
                  infoBits: 145311,
                  versionNumber: 35,
                  alignmentPatternCenters: [6, 30, 54, 78, 102, 126, 150],
                  errorCorrectionLevels: [
                    {
                      ecCodewordsPerBlock: 30,
                      ecBlocks: [
                        { numBlocks: 12, dataCodewordsPerBlock: 121 },
                        { numBlocks: 7, dataCodewordsPerBlock: 122 }
                      ]
                    },
                    {
                      ecCodewordsPerBlock: 28,
                      ecBlocks: [
                        { numBlocks: 12, dataCodewordsPerBlock: 47 },
                        { numBlocks: 26, dataCodewordsPerBlock: 48 }
                      ]
                    },
                    {
                      ecCodewordsPerBlock: 30,
                      ecBlocks: [
                        { numBlocks: 39, dataCodewordsPerBlock: 24 },
                        { numBlocks: 14, dataCodewordsPerBlock: 25 }
                      ]
                    },
                    {
                      ecCodewordsPerBlock: 30,
                      ecBlocks: [
                        { numBlocks: 22, dataCodewordsPerBlock: 15 },
                        { numBlocks: 41, dataCodewordsPerBlock: 16 }
                      ]
                    }
                  ]
                },
                {
                  infoBits: 150283,
                  versionNumber: 36,
                  alignmentPatternCenters: [6, 24, 50, 76, 102, 128, 154],
                  errorCorrectionLevels: [
                    {
                      ecCodewordsPerBlock: 30,
                      ecBlocks: [
                        { numBlocks: 6, dataCodewordsPerBlock: 121 },
                        { numBlocks: 14, dataCodewordsPerBlock: 122 }
                      ]
                    },
                    {
                      ecCodewordsPerBlock: 28,
                      ecBlocks: [
                        { numBlocks: 6, dataCodewordsPerBlock: 47 },
                        { numBlocks: 34, dataCodewordsPerBlock: 48 }
                      ]
                    },
                    {
                      ecCodewordsPerBlock: 30,
                      ecBlocks: [
                        { numBlocks: 46, dataCodewordsPerBlock: 24 },
                        { numBlocks: 10, dataCodewordsPerBlock: 25 }
                      ]
                    },
                    {
                      ecCodewordsPerBlock: 30,
                      ecBlocks: [
                        { numBlocks: 2, dataCodewordsPerBlock: 15 },
                        { numBlocks: 64, dataCodewordsPerBlock: 16 }
                      ]
                    }
                  ]
                },
                {
                  infoBits: 152622,
                  versionNumber: 37,
                  alignmentPatternCenters: [6, 28, 54, 80, 106, 132, 158],
                  errorCorrectionLevels: [
                    {
                      ecCodewordsPerBlock: 30,
                      ecBlocks: [
                        { numBlocks: 17, dataCodewordsPerBlock: 122 },
                        { numBlocks: 4, dataCodewordsPerBlock: 123 }
                      ]
                    },
                    {
                      ecCodewordsPerBlock: 28,
                      ecBlocks: [
                        { numBlocks: 29, dataCodewordsPerBlock: 46 },
                        { numBlocks: 14, dataCodewordsPerBlock: 47 }
                      ]
                    },
                    {
                      ecCodewordsPerBlock: 30,
                      ecBlocks: [
                        { numBlocks: 49, dataCodewordsPerBlock: 24 },
                        { numBlocks: 10, dataCodewordsPerBlock: 25 }
                      ]
                    },
                    {
                      ecCodewordsPerBlock: 30,
                      ecBlocks: [
                        { numBlocks: 24, dataCodewordsPerBlock: 15 },
                        { numBlocks: 46, dataCodewordsPerBlock: 16 }
                      ]
                    }
                  ]
                },
                {
                  infoBits: 158308,
                  versionNumber: 38,
                  alignmentPatternCenters: [6, 32, 58, 84, 110, 136, 162],
                  errorCorrectionLevels: [
                    {
                      ecCodewordsPerBlock: 30,
                      ecBlocks: [
                        { numBlocks: 4, dataCodewordsPerBlock: 122 },
                        { numBlocks: 18, dataCodewordsPerBlock: 123 }
                      ]
                    },
                    {
                      ecCodewordsPerBlock: 28,
                      ecBlocks: [
                        { numBlocks: 13, dataCodewordsPerBlock: 46 },
                        { numBlocks: 32, dataCodewordsPerBlock: 47 }
                      ]
                    },
                    {
                      ecCodewordsPerBlock: 30,
                      ecBlocks: [
                        { numBlocks: 48, dataCodewordsPerBlock: 24 },
                        { numBlocks: 14, dataCodewordsPerBlock: 25 }
                      ]
                    },
                    {
                      ecCodewordsPerBlock: 30,
                      ecBlocks: [
                        { numBlocks: 42, dataCodewordsPerBlock: 15 },
                        { numBlocks: 32, dataCodewordsPerBlock: 16 }
                      ]
                    }
                  ]
                },
                {
                  infoBits: 161089,
                  versionNumber: 39,
                  alignmentPatternCenters: [6, 26, 54, 82, 110, 138, 166],
                  errorCorrectionLevels: [
                    {
                      ecCodewordsPerBlock: 30,
                      ecBlocks: [
                        { numBlocks: 20, dataCodewordsPerBlock: 117 },
                        { numBlocks: 4, dataCodewordsPerBlock: 118 }
                      ]
                    },
                    {
                      ecCodewordsPerBlock: 28,
                      ecBlocks: [
                        { numBlocks: 40, dataCodewordsPerBlock: 47 },
                        { numBlocks: 7, dataCodewordsPerBlock: 48 }
                      ]
                    },
                    {
                      ecCodewordsPerBlock: 30,
                      ecBlocks: [
                        { numBlocks: 43, dataCodewordsPerBlock: 24 },
                        { numBlocks: 22, dataCodewordsPerBlock: 25 }
                      ]
                    },
                    {
                      ecCodewordsPerBlock: 30,
                      ecBlocks: [
                        { numBlocks: 10, dataCodewordsPerBlock: 15 },
                        { numBlocks: 67, dataCodewordsPerBlock: 16 }
                      ]
                    }
                  ]
                },
                {
                  infoBits: 167017,
                  versionNumber: 40,
                  alignmentPatternCenters: [6, 30, 58, 86, 114, 142, 170],
                  errorCorrectionLevels: [
                    {
                      ecCodewordsPerBlock: 30,
                      ecBlocks: [
                        { numBlocks: 19, dataCodewordsPerBlock: 118 },
                        { numBlocks: 6, dataCodewordsPerBlock: 119 }
                      ]
                    },
                    {
                      ecCodewordsPerBlock: 28,
                      ecBlocks: [
                        { numBlocks: 18, dataCodewordsPerBlock: 47 },
                        { numBlocks: 31, dataCodewordsPerBlock: 48 }
                      ]
                    },
                    {
                      ecCodewordsPerBlock: 30,
                      ecBlocks: [
                        { numBlocks: 34, dataCodewordsPerBlock: 24 },
                        { numBlocks: 34, dataCodewordsPerBlock: 25 }
                      ]
                    },
                    {
                      ecCodewordsPerBlock: 30,
                      ecBlocks: [
                        { numBlocks: 20, dataCodewordsPerBlock: 15 },
                        { numBlocks: 61, dataCodewordsPerBlock: 16 }
                      ]
                    }
                  ]
                }
              ];
            }),
            /* 11 */
            /***/
            (function(module2, exports2, __webpack_require__) {
              "use strict";
              Object.defineProperty(exports2, "__esModule", { value: true });
              var BitMatrix_1 = __webpack_require__(0);
              function squareToQuadrilateral(p1, p2, p3, p4) {
                var dx3 = p1.x - p2.x + p3.x - p4.x;
                var dy3 = p1.y - p2.y + p3.y - p4.y;
                if (dx3 === 0 && dy3 === 0) {
                  return {
                    a11: p2.x - p1.x,
                    a12: p2.y - p1.y,
                    a13: 0,
                    a21: p3.x - p2.x,
                    a22: p3.y - p2.y,
                    a23: 0,
                    a31: p1.x,
                    a32: p1.y,
                    a33: 1
                  };
                } else {
                  var dx1 = p2.x - p3.x;
                  var dx2 = p4.x - p3.x;
                  var dy1 = p2.y - p3.y;
                  var dy2 = p4.y - p3.y;
                  var denominator = dx1 * dy2 - dx2 * dy1;
                  var a13 = (dx3 * dy2 - dx2 * dy3) / denominator;
                  var a23 = (dx1 * dy3 - dx3 * dy1) / denominator;
                  return {
                    a11: p2.x - p1.x + a13 * p2.x,
                    a12: p2.y - p1.y + a13 * p2.y,
                    a13,
                    a21: p4.x - p1.x + a23 * p4.x,
                    a22: p4.y - p1.y + a23 * p4.y,
                    a23,
                    a31: p1.x,
                    a32: p1.y,
                    a33: 1
                  };
                }
              }
              function quadrilateralToSquare(p1, p2, p3, p4) {
                var sToQ = squareToQuadrilateral(p1, p2, p3, p4);
                return {
                  a11: sToQ.a22 * sToQ.a33 - sToQ.a23 * sToQ.a32,
                  a12: sToQ.a13 * sToQ.a32 - sToQ.a12 * sToQ.a33,
                  a13: sToQ.a12 * sToQ.a23 - sToQ.a13 * sToQ.a22,
                  a21: sToQ.a23 * sToQ.a31 - sToQ.a21 * sToQ.a33,
                  a22: sToQ.a11 * sToQ.a33 - sToQ.a13 * sToQ.a31,
                  a23: sToQ.a13 * sToQ.a21 - sToQ.a11 * sToQ.a23,
                  a31: sToQ.a21 * sToQ.a32 - sToQ.a22 * sToQ.a31,
                  a32: sToQ.a12 * sToQ.a31 - sToQ.a11 * sToQ.a32,
                  a33: sToQ.a11 * sToQ.a22 - sToQ.a12 * sToQ.a21
                };
              }
              function times(a, b) {
                return {
                  a11: a.a11 * b.a11 + a.a21 * b.a12 + a.a31 * b.a13,
                  a12: a.a12 * b.a11 + a.a22 * b.a12 + a.a32 * b.a13,
                  a13: a.a13 * b.a11 + a.a23 * b.a12 + a.a33 * b.a13,
                  a21: a.a11 * b.a21 + a.a21 * b.a22 + a.a31 * b.a23,
                  a22: a.a12 * b.a21 + a.a22 * b.a22 + a.a32 * b.a23,
                  a23: a.a13 * b.a21 + a.a23 * b.a22 + a.a33 * b.a23,
                  a31: a.a11 * b.a31 + a.a21 * b.a32 + a.a31 * b.a33,
                  a32: a.a12 * b.a31 + a.a22 * b.a32 + a.a32 * b.a33,
                  a33: a.a13 * b.a31 + a.a23 * b.a32 + a.a33 * b.a33
                };
              }
              function extract2(image, location2) {
                var qToS = quadrilateralToSquare({ x: 3.5, y: 3.5 }, { x: location2.dimension - 3.5, y: 3.5 }, { x: location2.dimension - 6.5, y: location2.dimension - 6.5 }, { x: 3.5, y: location2.dimension - 3.5 });
                var sToQ = squareToQuadrilateral(location2.topLeft, location2.topRight, location2.alignmentPattern, location2.bottomLeft);
                var transform = times(sToQ, qToS);
                var matrix = BitMatrix_1.BitMatrix.createEmpty(location2.dimension, location2.dimension);
                var mappingFunction = function(x2, y2) {
                  var denominator = transform.a13 * x2 + transform.a23 * y2 + transform.a33;
                  return {
                    x: (transform.a11 * x2 + transform.a21 * y2 + transform.a31) / denominator,
                    y: (transform.a12 * x2 + transform.a22 * y2 + transform.a32) / denominator
                  };
                };
                for (var y = 0; y < location2.dimension; y++) {
                  for (var x = 0; x < location2.dimension; x++) {
                    var xValue = x + 0.5;
                    var yValue = y + 0.5;
                    var sourcePixel = mappingFunction(xValue, yValue);
                    matrix.set(x, y, image.get(Math.floor(sourcePixel.x), Math.floor(sourcePixel.y)));
                  }
                }
                return {
                  matrix,
                  mappingFunction
                };
              }
              exports2.extract = extract2;
            }),
            /* 12 */
            /***/
            (function(module2, exports2, __webpack_require__) {
              "use strict";
              Object.defineProperty(exports2, "__esModule", { value: true });
              var MAX_FINDERPATTERNS_TO_SEARCH = 4;
              var MIN_QUAD_RATIO = 0.5;
              var MAX_QUAD_RATIO = 1.5;
              var distance = function(a, b) {
                return Math.sqrt(Math.pow(b.x - a.x, 2) + Math.pow(b.y - a.y, 2));
              };
              function sum(values) {
                return values.reduce(function(a, b) {
                  return a + b;
                });
              }
              function reorderFinderPatterns(pattern1, pattern2, pattern3) {
                var _a, _b, _c, _d;
                var oneTwoDistance = distance(pattern1, pattern2);
                var twoThreeDistance = distance(pattern2, pattern3);
                var oneThreeDistance = distance(pattern1, pattern3);
                var bottomLeft;
                var topLeft;
                var topRight;
                if (twoThreeDistance >= oneTwoDistance && twoThreeDistance >= oneThreeDistance) {
                  _a = [pattern2, pattern1, pattern3], bottomLeft = _a[0], topLeft = _a[1], topRight = _a[2];
                } else if (oneThreeDistance >= twoThreeDistance && oneThreeDistance >= oneTwoDistance) {
                  _b = [pattern1, pattern2, pattern3], bottomLeft = _b[0], topLeft = _b[1], topRight = _b[2];
                } else {
                  _c = [pattern1, pattern3, pattern2], bottomLeft = _c[0], topLeft = _c[1], topRight = _c[2];
                }
                if ((topRight.x - topLeft.x) * (bottomLeft.y - topLeft.y) - (topRight.y - topLeft.y) * (bottomLeft.x - topLeft.x) < 0) {
                  _d = [topRight, bottomLeft], bottomLeft = _d[0], topRight = _d[1];
                }
                return { bottomLeft, topLeft, topRight };
              }
              function computeDimension(topLeft, topRight, bottomLeft, matrix) {
                var moduleSize = (sum(countBlackWhiteRun(topLeft, bottomLeft, matrix, 5)) / 7 + // Divide by 7 since the ratio is 1:1:3:1:1
                sum(countBlackWhiteRun(topLeft, topRight, matrix, 5)) / 7 + sum(countBlackWhiteRun(bottomLeft, topLeft, matrix, 5)) / 7 + sum(countBlackWhiteRun(topRight, topLeft, matrix, 5)) / 7) / 4;
                if (moduleSize < 1) {
                  throw new Error("Invalid module size");
                }
                var topDimension = Math.round(distance(topLeft, topRight) / moduleSize);
                var sideDimension = Math.round(distance(topLeft, bottomLeft) / moduleSize);
                var dimension = Math.floor((topDimension + sideDimension) / 2) + 7;
                switch (dimension % 4) {
                  case 0:
                    dimension++;
                    break;
                  case 2:
                    dimension--;
                    break;
                }
                return { dimension, moduleSize };
              }
              function countBlackWhiteRunTowardsPoint(origin, end, matrix, length) {
                var switchPoints = [{ x: Math.floor(origin.x), y: Math.floor(origin.y) }];
                var steep = Math.abs(end.y - origin.y) > Math.abs(end.x - origin.x);
                var fromX;
                var fromY;
                var toX;
                var toY;
                if (steep) {
                  fromX = Math.floor(origin.y);
                  fromY = Math.floor(origin.x);
                  toX = Math.floor(end.y);
                  toY = Math.floor(end.x);
                } else {
                  fromX = Math.floor(origin.x);
                  fromY = Math.floor(origin.y);
                  toX = Math.floor(end.x);
                  toY = Math.floor(end.y);
                }
                var dx = Math.abs(toX - fromX);
                var dy = Math.abs(toY - fromY);
                var error2 = Math.floor(-dx / 2);
                var xStep = fromX < toX ? 1 : -1;
                var yStep = fromY < toY ? 1 : -1;
                var currentPixel = true;
                for (var x = fromX, y = fromY; x !== toX + xStep; x += xStep) {
                  var realX = steep ? y : x;
                  var realY = steep ? x : y;
                  if (matrix.get(realX, realY) !== currentPixel) {
                    currentPixel = !currentPixel;
                    switchPoints.push({ x: realX, y: realY });
                    if (switchPoints.length === length + 1) {
                      break;
                    }
                  }
                  error2 += dy;
                  if (error2 > 0) {
                    if (y === toY) {
                      break;
                    }
                    y += yStep;
                    error2 -= dx;
                  }
                }
                var distances = [];
                for (var i4 = 0; i4 < length; i4++) {
                  if (switchPoints[i4] && switchPoints[i4 + 1]) {
                    distances.push(distance(switchPoints[i4], switchPoints[i4 + 1]));
                  } else {
                    distances.push(0);
                  }
                }
                return distances;
              }
              function countBlackWhiteRun(origin, end, matrix, length) {
                var _a;
                var rise = end.y - origin.y;
                var run2 = end.x - origin.x;
                var towardsEnd = countBlackWhiteRunTowardsPoint(origin, end, matrix, Math.ceil(length / 2));
                var awayFromEnd = countBlackWhiteRunTowardsPoint(origin, { x: origin.x - run2, y: origin.y - rise }, matrix, Math.ceil(length / 2));
                var middleValue = towardsEnd.shift() + awayFromEnd.shift() - 1;
                return (_a = awayFromEnd.concat(middleValue)).concat.apply(_a, towardsEnd);
              }
              function scoreBlackWhiteRun(sequence, ratios) {
                var averageSize = sum(sequence) / sum(ratios);
                var error2 = 0;
                ratios.forEach(function(ratio, i4) {
                  error2 += Math.pow(sequence[i4] - ratio * averageSize, 2);
                });
                return { averageSize, error: error2 };
              }
              function scorePattern(point, ratios, matrix) {
                try {
                  var horizontalRun = countBlackWhiteRun(point, { x: -1, y: point.y }, matrix, ratios.length);
                  var verticalRun = countBlackWhiteRun(point, { x: point.x, y: -1 }, matrix, ratios.length);
                  var topLeftPoint = {
                    x: Math.max(0, point.x - point.y) - 1,
                    y: Math.max(0, point.y - point.x) - 1
                  };
                  var topLeftBottomRightRun = countBlackWhiteRun(point, topLeftPoint, matrix, ratios.length);
                  var bottomLeftPoint = {
                    x: Math.min(matrix.width, point.x + point.y) + 1,
                    y: Math.min(matrix.height, point.y + point.x) + 1
                  };
                  var bottomLeftTopRightRun = countBlackWhiteRun(point, bottomLeftPoint, matrix, ratios.length);
                  var horzError = scoreBlackWhiteRun(horizontalRun, ratios);
                  var vertError = scoreBlackWhiteRun(verticalRun, ratios);
                  var diagDownError = scoreBlackWhiteRun(topLeftBottomRightRun, ratios);
                  var diagUpError = scoreBlackWhiteRun(bottomLeftTopRightRun, ratios);
                  var ratioError = Math.sqrt(horzError.error * horzError.error + vertError.error * vertError.error + diagDownError.error * diagDownError.error + diagUpError.error * diagUpError.error);
                  var avgSize = (horzError.averageSize + vertError.averageSize + diagDownError.averageSize + diagUpError.averageSize) / 4;
                  var sizeError = (Math.pow(horzError.averageSize - avgSize, 2) + Math.pow(vertError.averageSize - avgSize, 2) + Math.pow(diagDownError.averageSize - avgSize, 2) + Math.pow(diagUpError.averageSize - avgSize, 2)) / avgSize;
                  return ratioError + sizeError;
                } catch (_a) {
                  return Infinity;
                }
              }
              function recenterLocation(matrix, p) {
                var leftX = Math.round(p.x);
                while (matrix.get(leftX, Math.round(p.y))) {
                  leftX--;
                }
                var rightX = Math.round(p.x);
                while (matrix.get(rightX, Math.round(p.y))) {
                  rightX++;
                }
                var x = (leftX + rightX) / 2;
                var topY = Math.round(p.y);
                while (matrix.get(Math.round(x), topY)) {
                  topY--;
                }
                var bottomY = Math.round(p.y);
                while (matrix.get(Math.round(x), bottomY)) {
                  bottomY++;
                }
                var y = (topY + bottomY) / 2;
                return { x, y };
              }
              function locate(matrix) {
                var finderPatternQuads = [];
                var activeFinderPatternQuads = [];
                var alignmentPatternQuads = [];
                var activeAlignmentPatternQuads = [];
                var _loop_1 = function(y2) {
                  var length_1 = 0;
                  var lastBit = false;
                  var scans = [0, 0, 0, 0, 0];
                  var _loop_2 = function(x2) {
                    var v = matrix.get(x2, y2);
                    if (v === lastBit) {
                      length_1++;
                    } else {
                      scans = [scans[1], scans[2], scans[3], scans[4], length_1];
                      length_1 = 1;
                      lastBit = v;
                      var averageFinderPatternBlocksize = sum(scans) / 7;
                      var validFinderPattern = Math.abs(scans[0] - averageFinderPatternBlocksize) < averageFinderPatternBlocksize && Math.abs(scans[1] - averageFinderPatternBlocksize) < averageFinderPatternBlocksize && Math.abs(scans[2] - 3 * averageFinderPatternBlocksize) < 3 * averageFinderPatternBlocksize && Math.abs(scans[3] - averageFinderPatternBlocksize) < averageFinderPatternBlocksize && Math.abs(scans[4] - averageFinderPatternBlocksize) < averageFinderPatternBlocksize && !v;
                      var averageAlignmentPatternBlocksize = sum(scans.slice(-3)) / 3;
                      var validAlignmentPattern = Math.abs(scans[2] - averageAlignmentPatternBlocksize) < averageAlignmentPatternBlocksize && Math.abs(scans[3] - averageAlignmentPatternBlocksize) < averageAlignmentPatternBlocksize && Math.abs(scans[4] - averageAlignmentPatternBlocksize) < averageAlignmentPatternBlocksize && v;
                      if (validFinderPattern) {
                        var endX_1 = x2 - scans[3] - scans[4];
                        var startX_1 = endX_1 - scans[2];
                        var line2 = { startX: startX_1, endX: endX_1, y: y2 };
                        var matchingQuads = activeFinderPatternQuads.filter(function(q2) {
                          return startX_1 >= q2.bottom.startX && startX_1 <= q2.bottom.endX || endX_1 >= q2.bottom.startX && startX_1 <= q2.bottom.endX || startX_1 <= q2.bottom.startX && endX_1 >= q2.bottom.endX && (scans[2] / (q2.bottom.endX - q2.bottom.startX) < MAX_QUAD_RATIO && scans[2] / (q2.bottom.endX - q2.bottom.startX) > MIN_QUAD_RATIO);
                        });
                        if (matchingQuads.length > 0) {
                          matchingQuads[0].bottom = line2;
                        } else {
                          activeFinderPatternQuads.push({ top: line2, bottom: line2 });
                        }
                      }
                      if (validAlignmentPattern) {
                        var endX_2 = x2 - scans[4];
                        var startX_2 = endX_2 - scans[3];
                        var line2 = { startX: startX_2, y: y2, endX: endX_2 };
                        var matchingQuads = activeAlignmentPatternQuads.filter(function(q2) {
                          return startX_2 >= q2.bottom.startX && startX_2 <= q2.bottom.endX || endX_2 >= q2.bottom.startX && startX_2 <= q2.bottom.endX || startX_2 <= q2.bottom.startX && endX_2 >= q2.bottom.endX && (scans[2] / (q2.bottom.endX - q2.bottom.startX) < MAX_QUAD_RATIO && scans[2] / (q2.bottom.endX - q2.bottom.startX) > MIN_QUAD_RATIO);
                        });
                        if (matchingQuads.length > 0) {
                          matchingQuads[0].bottom = line2;
                        } else {
                          activeAlignmentPatternQuads.push({ top: line2, bottom: line2 });
                        }
                      }
                    }
                  };
                  for (var x = -1; x <= matrix.width; x++) {
                    _loop_2(x);
                  }
                  finderPatternQuads.push.apply(finderPatternQuads, activeFinderPatternQuads.filter(function(q2) {
                    return q2.bottom.y !== y2 && q2.bottom.y - q2.top.y >= 2;
                  }));
                  activeFinderPatternQuads = activeFinderPatternQuads.filter(function(q2) {
                    return q2.bottom.y === y2;
                  });
                  alignmentPatternQuads.push.apply(alignmentPatternQuads, activeAlignmentPatternQuads.filter(function(q2) {
                    return q2.bottom.y !== y2;
                  }));
                  activeAlignmentPatternQuads = activeAlignmentPatternQuads.filter(function(q2) {
                    return q2.bottom.y === y2;
                  });
                };
                for (var y = 0; y <= matrix.height; y++) {
                  _loop_1(y);
                }
                finderPatternQuads.push.apply(finderPatternQuads, activeFinderPatternQuads.filter(function(q2) {
                  return q2.bottom.y - q2.top.y >= 2;
                }));
                alignmentPatternQuads.push.apply(alignmentPatternQuads, activeAlignmentPatternQuads);
                var finderPatternGroups = finderPatternQuads.filter(function(q2) {
                  return q2.bottom.y - q2.top.y >= 2;
                }).map(function(q2) {
                  var x = (q2.top.startX + q2.top.endX + q2.bottom.startX + q2.bottom.endX) / 4;
                  var y2 = (q2.top.y + q2.bottom.y + 1) / 2;
                  if (!matrix.get(Math.round(x), Math.round(y2))) {
                    return;
                  }
                  var lengths = [q2.top.endX - q2.top.startX, q2.bottom.endX - q2.bottom.startX, q2.bottom.y - q2.top.y + 1];
                  var size = sum(lengths) / lengths.length;
                  var score = scorePattern({ x: Math.round(x), y: Math.round(y2) }, [1, 1, 3, 1, 1], matrix);
                  return { score, x, y: y2, size };
                }).filter(function(q2) {
                  return !!q2;
                }).sort(function(a, b) {
                  return a.score - b.score;
                }).map(function(point, i4, finderPatterns) {
                  if (i4 > MAX_FINDERPATTERNS_TO_SEARCH) {
                    return null;
                  }
                  var otherPoints = finderPatterns.filter(function(p, ii) {
                    return i4 !== ii;
                  }).map(function(p) {
                    return { x: p.x, y: p.y, score: p.score + Math.pow(p.size - point.size, 2) / point.size, size: p.size };
                  }).sort(function(a, b) {
                    return a.score - b.score;
                  });
                  if (otherPoints.length < 2) {
                    return null;
                  }
                  var score = point.score + otherPoints[0].score + otherPoints[1].score;
                  return { points: [point].concat(otherPoints.slice(0, 2)), score };
                }).filter(function(q2) {
                  return !!q2;
                }).sort(function(a, b) {
                  return a.score - b.score;
                });
                if (finderPatternGroups.length === 0) {
                  return null;
                }
                var _a = reorderFinderPatterns(finderPatternGroups[0].points[0], finderPatternGroups[0].points[1], finderPatternGroups[0].points[2]), topRight = _a.topRight, topLeft = _a.topLeft, bottomLeft = _a.bottomLeft;
                var alignment = findAlignmentPattern(matrix, alignmentPatternQuads, topRight, topLeft, bottomLeft);
                var result = [];
                if (alignment) {
                  result.push({
                    alignmentPattern: { x: alignment.alignmentPattern.x, y: alignment.alignmentPattern.y },
                    bottomLeft: { x: bottomLeft.x, y: bottomLeft.y },
                    dimension: alignment.dimension,
                    topLeft: { x: topLeft.x, y: topLeft.y },
                    topRight: { x: topRight.x, y: topRight.y }
                  });
                }
                var midTopRight = recenterLocation(matrix, topRight);
                var midTopLeft = recenterLocation(matrix, topLeft);
                var midBottomLeft = recenterLocation(matrix, bottomLeft);
                var centeredAlignment = findAlignmentPattern(matrix, alignmentPatternQuads, midTopRight, midTopLeft, midBottomLeft);
                if (centeredAlignment) {
                  result.push({
                    alignmentPattern: { x: centeredAlignment.alignmentPattern.x, y: centeredAlignment.alignmentPattern.y },
                    bottomLeft: { x: midBottomLeft.x, y: midBottomLeft.y },
                    topLeft: { x: midTopLeft.x, y: midTopLeft.y },
                    topRight: { x: midTopRight.x, y: midTopRight.y },
                    dimension: centeredAlignment.dimension
                  });
                }
                if (result.length === 0) {
                  return null;
                }
                return result;
              }
              exports2.locate = locate;
              function findAlignmentPattern(matrix, alignmentPatternQuads, topRight, topLeft, bottomLeft) {
                var _a;
                var dimension;
                var moduleSize;
                try {
                  _a = computeDimension(topLeft, topRight, bottomLeft, matrix), dimension = _a.dimension, moduleSize = _a.moduleSize;
                } catch (e) {
                  return null;
                }
                var bottomRightFinderPattern = {
                  x: topRight.x - topLeft.x + bottomLeft.x,
                  y: topRight.y - topLeft.y + bottomLeft.y
                };
                var modulesBetweenFinderPatterns = (distance(topLeft, bottomLeft) + distance(topLeft, topRight)) / 2 / moduleSize;
                var correctionToTopLeft = 1 - 3 / modulesBetweenFinderPatterns;
                var expectedAlignmentPattern = {
                  x: topLeft.x + correctionToTopLeft * (bottomRightFinderPattern.x - topLeft.x),
                  y: topLeft.y + correctionToTopLeft * (bottomRightFinderPattern.y - topLeft.y)
                };
                var alignmentPatterns = alignmentPatternQuads.map(function(q2) {
                  var x = (q2.top.startX + q2.top.endX + q2.bottom.startX + q2.bottom.endX) / 4;
                  var y = (q2.top.y + q2.bottom.y + 1) / 2;
                  if (!matrix.get(Math.floor(x), Math.floor(y))) {
                    return;
                  }
                  var lengths = [q2.top.endX - q2.top.startX, q2.bottom.endX - q2.bottom.startX, q2.bottom.y - q2.top.y + 1];
                  var size = sum(lengths) / lengths.length;
                  var sizeScore = scorePattern({ x: Math.floor(x), y: Math.floor(y) }, [1, 1, 1], matrix);
                  var score = sizeScore + distance({ x, y }, expectedAlignmentPattern);
                  return { x, y, score };
                }).filter(function(v) {
                  return !!v;
                }).sort(function(a, b) {
                  return a.score - b.score;
                });
                var alignmentPattern = modulesBetweenFinderPatterns >= 15 && alignmentPatterns.length ? alignmentPatterns[0] : expectedAlignmentPattern;
                return { alignmentPattern, dimension };
              }
            })
            /******/
          ])["default"]
        );
      });
    }
  });

  // node_modules/@noble/hashes/utils.js
  function isBytes(a) {
    return a instanceof Uint8Array || ArrayBuffer.isView(a) && a.constructor.name === "Uint8Array";
  }
  function anumber(n, title = "") {
    if (!Number.isSafeInteger(n) || n < 0) {
      const prefix = title && `"${title}" `;
      throw new Error(`${prefix}expected integer >= 0, got ${n}`);
    }
  }
  function abytes(value, length, title = "") {
    const bytes = isBytes(value);
    const len = value?.length;
    const needsLen = length !== void 0;
    if (!bytes || needsLen && len !== length) {
      const prefix = title && `"${title}" `;
      const ofLen = needsLen ? ` of length ${length}` : "";
      const got = bytes ? `length=${len}` : `type=${typeof value}`;
      throw new Error(prefix + "expected Uint8Array" + ofLen + ", got " + got);
    }
    return value;
  }
  function ahash(h) {
    if (typeof h !== "function" || typeof h.create !== "function")
      throw new Error("Hash must wrapped by utils.createHasher");
    anumber(h.outputLen);
    anumber(h.blockLen);
  }
  function aexists(instance, checkFinished = true) {
    if (instance.destroyed)
      throw new Error("Hash instance has been destroyed");
    if (checkFinished && instance.finished)
      throw new Error("Hash#digest() has already been called");
  }
  function aoutput(out, instance) {
    abytes(out, void 0, "digestInto() output");
    const min = instance.outputLen;
    if (out.length < min) {
      throw new Error('"digestInto() output" expected to be of length >=' + min);
    }
  }
  function clean(...arrays) {
    for (let i4 = 0; i4 < arrays.length; i4++) {
      arrays[i4].fill(0);
    }
  }
  function createView(arr) {
    return new DataView(arr.buffer, arr.byteOffset, arr.byteLength);
  }
  function rotr(word, shift) {
    return word << 32 - shift | word >>> shift;
  }
  function rotl(word, shift) {
    return word << shift | word >>> 32 - shift >>> 0;
  }
  var hasHexBuiltin = /* @__PURE__ */ (() => (
    // @ts-ignore
    typeof Uint8Array.from([]).toHex === "function" && typeof Uint8Array.fromHex === "function"
  ))();
  var hexes = /* @__PURE__ */ Array.from({ length: 256 }, (_, i4) => i4.toString(16).padStart(2, "0"));
  function bytesToHex(bytes) {
    abytes(bytes);
    if (hasHexBuiltin)
      return bytes.toHex();
    let hex2 = "";
    for (let i4 = 0; i4 < bytes.length; i4++) {
      hex2 += hexes[bytes[i4]];
    }
    return hex2;
  }
  var asciis = { _0: 48, _9: 57, A: 65, F: 70, a: 97, f: 102 };
  function asciiToBase16(ch) {
    if (ch >= asciis._0 && ch <= asciis._9)
      return ch - asciis._0;
    if (ch >= asciis.A && ch <= asciis.F)
      return ch - (asciis.A - 10);
    if (ch >= asciis.a && ch <= asciis.f)
      return ch - (asciis.a - 10);
    return;
  }
  function hexToBytes(hex2) {
    if (typeof hex2 !== "string")
      throw new Error("hex string expected, got " + typeof hex2);
    if (hasHexBuiltin)
      return Uint8Array.fromHex(hex2);
    const hl2 = hex2.length;
    const al = hl2 / 2;
    if (hl2 % 2)
      throw new Error("hex string expected, got unpadded hex of length " + hl2);
    const array = new Uint8Array(al);
    for (let ai = 0, hi = 0; ai < al; ai++, hi += 2) {
      const n1 = asciiToBase16(hex2.charCodeAt(hi));
      const n2 = asciiToBase16(hex2.charCodeAt(hi + 1));
      if (n1 === void 0 || n2 === void 0) {
        const char = hex2[hi] + hex2[hi + 1];
        throw new Error('hex string expected, got non-hex character "' + char + '" at index ' + hi);
      }
      array[ai] = n1 * 16 + n2;
    }
    return array;
  }
  function utf8ToBytes(str) {
    if (typeof str !== "string")
      throw new Error("string expected");
    return new Uint8Array(new TextEncoder().encode(str));
  }
  function kdfInputToBytes(data, errorTitle = "") {
    if (typeof data === "string")
      return utf8ToBytes(data);
    return abytes(data, void 0, errorTitle);
  }
  function concatBytes(...arrays) {
    let sum = 0;
    for (let i4 = 0; i4 < arrays.length; i4++) {
      const a = arrays[i4];
      abytes(a);
      sum += a.length;
    }
    const res = new Uint8Array(sum);
    for (let i4 = 0, pad3 = 0; i4 < arrays.length; i4++) {
      const a = arrays[i4];
      res.set(a, pad3);
      pad3 += a.length;
    }
    return res;
  }
  function checkOpts(defaults, opts) {
    if (opts !== void 0 && {}.toString.call(opts) !== "[object Object]")
      throw new Error("options must be object or undefined");
    const merged = Object.assign(defaults, opts);
    return merged;
  }
  function createHasher(hashCons, info = {}) {
    const hashC = (msg, opts) => hashCons(opts).update(msg).digest();
    const tmp = hashCons(void 0);
    hashC.outputLen = tmp.outputLen;
    hashC.blockLen = tmp.blockLen;
    hashC.create = (opts) => hashCons(opts);
    Object.assign(hashC, info);
    return Object.freeze(hashC);
  }
  function randomBytes(bytesLength = 32) {
    const cr = typeof globalThis === "object" ? globalThis.crypto : null;
    if (typeof cr?.getRandomValues !== "function")
      throw new Error("crypto.getRandomValues must be defined");
    return cr.getRandomValues(new Uint8Array(bytesLength));
  }
  var oidNist = (suffix) => ({
    oid: Uint8Array.from([6, 9, 96, 134, 72, 1, 101, 3, 4, 2, suffix])
  });

  // node_modules/@noble/hashes/_md.js
  function Chi(a, b, c) {
    return a & b ^ ~a & c;
  }
  function Maj(a, b, c) {
    return a & b ^ a & c ^ b & c;
  }
  var HashMD = class {
    blockLen;
    outputLen;
    padOffset;
    isLE;
    // For partial updates less than block size
    buffer;
    view;
    finished = false;
    length = 0;
    pos = 0;
    destroyed = false;
    constructor(blockLen, outputLen, padOffset, isLE2) {
      this.blockLen = blockLen;
      this.outputLen = outputLen;
      this.padOffset = padOffset;
      this.isLE = isLE2;
      this.buffer = new Uint8Array(blockLen);
      this.view = createView(this.buffer);
    }
    update(data) {
      aexists(this);
      abytes(data);
      const { view, buffer, blockLen } = this;
      const len = data.length;
      for (let pos = 0; pos < len; ) {
        const take = Math.min(blockLen - this.pos, len - pos);
        if (take === blockLen) {
          const dataView = createView(data);
          for (; blockLen <= len - pos; pos += blockLen)
            this.process(dataView, pos);
          continue;
        }
        buffer.set(data.subarray(pos, pos + take), this.pos);
        this.pos += take;
        pos += take;
        if (this.pos === blockLen) {
          this.process(view, 0);
          this.pos = 0;
        }
      }
      this.length += data.length;
      this.roundClean();
      return this;
    }
    digestInto(out) {
      aexists(this);
      aoutput(out, this);
      this.finished = true;
      const { buffer, view, blockLen, isLE: isLE2 } = this;
      let { pos } = this;
      buffer[pos++] = 128;
      clean(this.buffer.subarray(pos));
      if (this.padOffset > blockLen - pos) {
        this.process(view, 0);
        pos = 0;
      }
      for (let i4 = pos; i4 < blockLen; i4++)
        buffer[i4] = 0;
      view.setBigUint64(blockLen - 8, BigInt(this.length * 8), isLE2);
      this.process(view, 0);
      const oview = createView(out);
      const len = this.outputLen;
      if (len % 4)
        throw new Error("_sha2: outputLen must be aligned to 32bit");
      const outLen = len / 4;
      const state = this.get();
      if (outLen > state.length)
        throw new Error("_sha2: outputLen bigger than state");
      for (let i4 = 0; i4 < outLen; i4++)
        oview.setUint32(4 * i4, state[i4], isLE2);
    }
    digest() {
      const { buffer, outputLen } = this;
      this.digestInto(buffer);
      const res = buffer.slice(0, outputLen);
      this.destroy();
      return res;
    }
    _cloneInto(to) {
      to ||= new this.constructor();
      to.set(...this.get());
      const { blockLen, buffer, length, finished, destroyed, pos } = this;
      to.destroyed = destroyed;
      to.finished = finished;
      to.length = length;
      to.pos = pos;
      if (length % blockLen)
        to.buffer.set(buffer);
      return to;
    }
    clone() {
      return this._cloneInto();
    }
  };
  var SHA256_IV = /* @__PURE__ */ Uint32Array.from([
    1779033703,
    3144134277,
    1013904242,
    2773480762,
    1359893119,
    2600822924,
    528734635,
    1541459225
  ]);
  var SHA512_IV = /* @__PURE__ */ Uint32Array.from([
    1779033703,
    4089235720,
    3144134277,
    2227873595,
    1013904242,
    4271175723,
    2773480762,
    1595750129,
    1359893119,
    2917565137,
    2600822924,
    725511199,
    528734635,
    4215389547,
    1541459225,
    327033209
  ]);

  // node_modules/@noble/hashes/_u64.js
  var U32_MASK64 = /* @__PURE__ */ BigInt(2 ** 32 - 1);
  var _32n = /* @__PURE__ */ BigInt(32);
  function fromBig(n, le = false) {
    if (le)
      return { h: Number(n & U32_MASK64), l: Number(n >> _32n & U32_MASK64) };
    return { h: Number(n >> _32n & U32_MASK64) | 0, l: Number(n & U32_MASK64) | 0 };
  }
  function split(lst, le = false) {
    const len = lst.length;
    let Ah = new Uint32Array(len);
    let Al = new Uint32Array(len);
    for (let i4 = 0; i4 < len; i4++) {
      const { h, l } = fromBig(lst[i4], le);
      [Ah[i4], Al[i4]] = [h, l];
    }
    return [Ah, Al];
  }
  var shrSH = (h, _l, s) => h >>> s;
  var shrSL = (h, l, s) => h << 32 - s | l >>> s;
  var rotrSH = (h, l, s) => h >>> s | l << 32 - s;
  var rotrSL = (h, l, s) => h << 32 - s | l >>> s;
  var rotrBH = (h, l, s) => h << 64 - s | l >>> s - 32;
  var rotrBL = (h, l, s) => h >>> s - 32 | l << 64 - s;
  function add(Ah, Al, Bh, Bl) {
    const l = (Al >>> 0) + (Bl >>> 0);
    return { h: Ah + Bh + (l / 2 ** 32 | 0) | 0, l: l | 0 };
  }
  var add3L = (Al, Bl, Cl) => (Al >>> 0) + (Bl >>> 0) + (Cl >>> 0);
  var add3H = (low, Ah, Bh, Ch) => Ah + Bh + Ch + (low / 2 ** 32 | 0) | 0;
  var add4L = (Al, Bl, Cl, Dl) => (Al >>> 0) + (Bl >>> 0) + (Cl >>> 0) + (Dl >>> 0);
  var add4H = (low, Ah, Bh, Ch, Dh) => Ah + Bh + Ch + Dh + (low / 2 ** 32 | 0) | 0;
  var add5L = (Al, Bl, Cl, Dl, El) => (Al >>> 0) + (Bl >>> 0) + (Cl >>> 0) + (Dl >>> 0) + (El >>> 0);
  var add5H = (low, Ah, Bh, Ch, Dh, Eh) => Ah + Bh + Ch + Dh + Eh + (low / 2 ** 32 | 0) | 0;

  // node_modules/@noble/hashes/sha2.js
  var SHA256_K = /* @__PURE__ */ Uint32Array.from([
    1116352408,
    1899447441,
    3049323471,
    3921009573,
    961987163,
    1508970993,
    2453635748,
    2870763221,
    3624381080,
    310598401,
    607225278,
    1426881987,
    1925078388,
    2162078206,
    2614888103,
    3248222580,
    3835390401,
    4022224774,
    264347078,
    604807628,
    770255983,
    1249150122,
    1555081692,
    1996064986,
    2554220882,
    2821834349,
    2952996808,
    3210313671,
    3336571891,
    3584528711,
    113926993,
    338241895,
    666307205,
    773529912,
    1294757372,
    1396182291,
    1695183700,
    1986661051,
    2177026350,
    2456956037,
    2730485921,
    2820302411,
    3259730800,
    3345764771,
    3516065817,
    3600352804,
    4094571909,
    275423344,
    430227734,
    506948616,
    659060556,
    883997877,
    958139571,
    1322822218,
    1537002063,
    1747873779,
    1955562222,
    2024104815,
    2227730452,
    2361852424,
    2428436474,
    2756734187,
    3204031479,
    3329325298
  ]);
  var SHA256_W = /* @__PURE__ */ new Uint32Array(64);
  var SHA2_32B = class extends HashMD {
    constructor(outputLen) {
      super(64, outputLen, 8, false);
    }
    get() {
      const { A, B, C: C2, D, E, F, G, H } = this;
      return [A, B, C2, D, E, F, G, H];
    }
    // prettier-ignore
    set(A, B, C2, D, E, F, G, H) {
      this.A = A | 0;
      this.B = B | 0;
      this.C = C2 | 0;
      this.D = D | 0;
      this.E = E | 0;
      this.F = F | 0;
      this.G = G | 0;
      this.H = H | 0;
    }
    process(view, offset) {
      for (let i4 = 0; i4 < 16; i4++, offset += 4)
        SHA256_W[i4] = view.getUint32(offset, false);
      for (let i4 = 16; i4 < 64; i4++) {
        const W15 = SHA256_W[i4 - 15];
        const W2 = SHA256_W[i4 - 2];
        const s0 = rotr(W15, 7) ^ rotr(W15, 18) ^ W15 >>> 3;
        const s1 = rotr(W2, 17) ^ rotr(W2, 19) ^ W2 >>> 10;
        SHA256_W[i4] = s1 + SHA256_W[i4 - 7] + s0 + SHA256_W[i4 - 16] | 0;
      }
      let { A, B, C: C2, D, E, F, G, H } = this;
      for (let i4 = 0; i4 < 64; i4++) {
        const sigma1 = rotr(E, 6) ^ rotr(E, 11) ^ rotr(E, 25);
        const T1 = H + sigma1 + Chi(E, F, G) + SHA256_K[i4] + SHA256_W[i4] | 0;
        const sigma0 = rotr(A, 2) ^ rotr(A, 13) ^ rotr(A, 22);
        const T2 = sigma0 + Maj(A, B, C2) | 0;
        H = G;
        G = F;
        F = E;
        E = D + T1 | 0;
        D = C2;
        C2 = B;
        B = A;
        A = T1 + T2 | 0;
      }
      A = A + this.A | 0;
      B = B + this.B | 0;
      C2 = C2 + this.C | 0;
      D = D + this.D | 0;
      E = E + this.E | 0;
      F = F + this.F | 0;
      G = G + this.G | 0;
      H = H + this.H | 0;
      this.set(A, B, C2, D, E, F, G, H);
    }
    roundClean() {
      clean(SHA256_W);
    }
    destroy() {
      this.set(0, 0, 0, 0, 0, 0, 0, 0);
      clean(this.buffer);
    }
  };
  var _SHA256 = class extends SHA2_32B {
    // We cannot use array here since array allows indexing by variable
    // which means optimizer/compiler cannot use registers.
    A = SHA256_IV[0] | 0;
    B = SHA256_IV[1] | 0;
    C = SHA256_IV[2] | 0;
    D = SHA256_IV[3] | 0;
    E = SHA256_IV[4] | 0;
    F = SHA256_IV[5] | 0;
    G = SHA256_IV[6] | 0;
    H = SHA256_IV[7] | 0;
    constructor() {
      super(32);
    }
  };
  var K512 = /* @__PURE__ */ (() => split([
    "0x428a2f98d728ae22",
    "0x7137449123ef65cd",
    "0xb5c0fbcfec4d3b2f",
    "0xe9b5dba58189dbbc",
    "0x3956c25bf348b538",
    "0x59f111f1b605d019",
    "0x923f82a4af194f9b",
    "0xab1c5ed5da6d8118",
    "0xd807aa98a3030242",
    "0x12835b0145706fbe",
    "0x243185be4ee4b28c",
    "0x550c7dc3d5ffb4e2",
    "0x72be5d74f27b896f",
    "0x80deb1fe3b1696b1",
    "0x9bdc06a725c71235",
    "0xc19bf174cf692694",
    "0xe49b69c19ef14ad2",
    "0xefbe4786384f25e3",
    "0x0fc19dc68b8cd5b5",
    "0x240ca1cc77ac9c65",
    "0x2de92c6f592b0275",
    "0x4a7484aa6ea6e483",
    "0x5cb0a9dcbd41fbd4",
    "0x76f988da831153b5",
    "0x983e5152ee66dfab",
    "0xa831c66d2db43210",
    "0xb00327c898fb213f",
    "0xbf597fc7beef0ee4",
    "0xc6e00bf33da88fc2",
    "0xd5a79147930aa725",
    "0x06ca6351e003826f",
    "0x142929670a0e6e70",
    "0x27b70a8546d22ffc",
    "0x2e1b21385c26c926",
    "0x4d2c6dfc5ac42aed",
    "0x53380d139d95b3df",
    "0x650a73548baf63de",
    "0x766a0abb3c77b2a8",
    "0x81c2c92e47edaee6",
    "0x92722c851482353b",
    "0xa2bfe8a14cf10364",
    "0xa81a664bbc423001",
    "0xc24b8b70d0f89791",
    "0xc76c51a30654be30",
    "0xd192e819d6ef5218",
    "0xd69906245565a910",
    "0xf40e35855771202a",
    "0x106aa07032bbd1b8",
    "0x19a4c116b8d2d0c8",
    "0x1e376c085141ab53",
    "0x2748774cdf8eeb99",
    "0x34b0bcb5e19b48a8",
    "0x391c0cb3c5c95a63",
    "0x4ed8aa4ae3418acb",
    "0x5b9cca4f7763e373",
    "0x682e6ff3d6b2b8a3",
    "0x748f82ee5defb2fc",
    "0x78a5636f43172f60",
    "0x84c87814a1f0ab72",
    "0x8cc702081a6439ec",
    "0x90befffa23631e28",
    "0xa4506cebde82bde9",
    "0xbef9a3f7b2c67915",
    "0xc67178f2e372532b",
    "0xca273eceea26619c",
    "0xd186b8c721c0c207",
    "0xeada7dd6cde0eb1e",
    "0xf57d4f7fee6ed178",
    "0x06f067aa72176fba",
    "0x0a637dc5a2c898a6",
    "0x113f9804bef90dae",
    "0x1b710b35131c471b",
    "0x28db77f523047d84",
    "0x32caab7b40c72493",
    "0x3c9ebe0a15c9bebc",
    "0x431d67c49c100d4c",
    "0x4cc5d4becb3e42b6",
    "0x597f299cfc657e2a",
    "0x5fcb6fab3ad6faec",
    "0x6c44198c4a475817"
  ].map((n) => BigInt(n))))();
  var SHA512_Kh = /* @__PURE__ */ (() => K512[0])();
  var SHA512_Kl = /* @__PURE__ */ (() => K512[1])();
  var SHA512_W_H = /* @__PURE__ */ new Uint32Array(80);
  var SHA512_W_L = /* @__PURE__ */ new Uint32Array(80);
  var SHA2_64B = class extends HashMD {
    constructor(outputLen) {
      super(128, outputLen, 16, false);
    }
    // prettier-ignore
    get() {
      const { Ah, Al, Bh, Bl, Ch, Cl, Dh, Dl, Eh, El, Fh, Fl, Gh, Gl, Hh, Hl } = this;
      return [Ah, Al, Bh, Bl, Ch, Cl, Dh, Dl, Eh, El, Fh, Fl, Gh, Gl, Hh, Hl];
    }
    // prettier-ignore
    set(Ah, Al, Bh, Bl, Ch, Cl, Dh, Dl, Eh, El, Fh, Fl, Gh, Gl, Hh, Hl) {
      this.Ah = Ah | 0;
      this.Al = Al | 0;
      this.Bh = Bh | 0;
      this.Bl = Bl | 0;
      this.Ch = Ch | 0;
      this.Cl = Cl | 0;
      this.Dh = Dh | 0;
      this.Dl = Dl | 0;
      this.Eh = Eh | 0;
      this.El = El | 0;
      this.Fh = Fh | 0;
      this.Fl = Fl | 0;
      this.Gh = Gh | 0;
      this.Gl = Gl | 0;
      this.Hh = Hh | 0;
      this.Hl = Hl | 0;
    }
    process(view, offset) {
      for (let i4 = 0; i4 < 16; i4++, offset += 4) {
        SHA512_W_H[i4] = view.getUint32(offset);
        SHA512_W_L[i4] = view.getUint32(offset += 4);
      }
      for (let i4 = 16; i4 < 80; i4++) {
        const W15h = SHA512_W_H[i4 - 15] | 0;
        const W15l = SHA512_W_L[i4 - 15] | 0;
        const s0h = rotrSH(W15h, W15l, 1) ^ rotrSH(W15h, W15l, 8) ^ shrSH(W15h, W15l, 7);
        const s0l = rotrSL(W15h, W15l, 1) ^ rotrSL(W15h, W15l, 8) ^ shrSL(W15h, W15l, 7);
        const W2h = SHA512_W_H[i4 - 2] | 0;
        const W2l = SHA512_W_L[i4 - 2] | 0;
        const s1h = rotrSH(W2h, W2l, 19) ^ rotrBH(W2h, W2l, 61) ^ shrSH(W2h, W2l, 6);
        const s1l = rotrSL(W2h, W2l, 19) ^ rotrBL(W2h, W2l, 61) ^ shrSL(W2h, W2l, 6);
        const SUMl = add4L(s0l, s1l, SHA512_W_L[i4 - 7], SHA512_W_L[i4 - 16]);
        const SUMh = add4H(SUMl, s0h, s1h, SHA512_W_H[i4 - 7], SHA512_W_H[i4 - 16]);
        SHA512_W_H[i4] = SUMh | 0;
        SHA512_W_L[i4] = SUMl | 0;
      }
      let { Ah, Al, Bh, Bl, Ch, Cl, Dh, Dl, Eh, El, Fh, Fl, Gh, Gl, Hh, Hl } = this;
      for (let i4 = 0; i4 < 80; i4++) {
        const sigma1h = rotrSH(Eh, El, 14) ^ rotrSH(Eh, El, 18) ^ rotrBH(Eh, El, 41);
        const sigma1l = rotrSL(Eh, El, 14) ^ rotrSL(Eh, El, 18) ^ rotrBL(Eh, El, 41);
        const CHIh = Eh & Fh ^ ~Eh & Gh;
        const CHIl = El & Fl ^ ~El & Gl;
        const T1ll = add5L(Hl, sigma1l, CHIl, SHA512_Kl[i4], SHA512_W_L[i4]);
        const T1h = add5H(T1ll, Hh, sigma1h, CHIh, SHA512_Kh[i4], SHA512_W_H[i4]);
        const T1l = T1ll | 0;
        const sigma0h = rotrSH(Ah, Al, 28) ^ rotrBH(Ah, Al, 34) ^ rotrBH(Ah, Al, 39);
        const sigma0l = rotrSL(Ah, Al, 28) ^ rotrBL(Ah, Al, 34) ^ rotrBL(Ah, Al, 39);
        const MAJh = Ah & Bh ^ Ah & Ch ^ Bh & Ch;
        const MAJl = Al & Bl ^ Al & Cl ^ Bl & Cl;
        Hh = Gh | 0;
        Hl = Gl | 0;
        Gh = Fh | 0;
        Gl = Fl | 0;
        Fh = Eh | 0;
        Fl = El | 0;
        ({ h: Eh, l: El } = add(Dh | 0, Dl | 0, T1h | 0, T1l | 0));
        Dh = Ch | 0;
        Dl = Cl | 0;
        Ch = Bh | 0;
        Cl = Bl | 0;
        Bh = Ah | 0;
        Bl = Al | 0;
        const All = add3L(T1l, sigma0l, MAJl);
        Ah = add3H(All, T1h, sigma0h, MAJh);
        Al = All | 0;
      }
      ({ h: Ah, l: Al } = add(this.Ah | 0, this.Al | 0, Ah | 0, Al | 0));
      ({ h: Bh, l: Bl } = add(this.Bh | 0, this.Bl | 0, Bh | 0, Bl | 0));
      ({ h: Ch, l: Cl } = add(this.Ch | 0, this.Cl | 0, Ch | 0, Cl | 0));
      ({ h: Dh, l: Dl } = add(this.Dh | 0, this.Dl | 0, Dh | 0, Dl | 0));
      ({ h: Eh, l: El } = add(this.Eh | 0, this.El | 0, Eh | 0, El | 0));
      ({ h: Fh, l: Fl } = add(this.Fh | 0, this.Fl | 0, Fh | 0, Fl | 0));
      ({ h: Gh, l: Gl } = add(this.Gh | 0, this.Gl | 0, Gh | 0, Gl | 0));
      ({ h: Hh, l: Hl } = add(this.Hh | 0, this.Hl | 0, Hh | 0, Hl | 0));
      this.set(Ah, Al, Bh, Bl, Ch, Cl, Dh, Dl, Eh, El, Fh, Fl, Gh, Gl, Hh, Hl);
    }
    roundClean() {
      clean(SHA512_W_H, SHA512_W_L);
    }
    destroy() {
      clean(this.buffer);
      this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
    }
  };
  var _SHA512 = class extends SHA2_64B {
    Ah = SHA512_IV[0] | 0;
    Al = SHA512_IV[1] | 0;
    Bh = SHA512_IV[2] | 0;
    Bl = SHA512_IV[3] | 0;
    Ch = SHA512_IV[4] | 0;
    Cl = SHA512_IV[5] | 0;
    Dh = SHA512_IV[6] | 0;
    Dl = SHA512_IV[7] | 0;
    Eh = SHA512_IV[8] | 0;
    El = SHA512_IV[9] | 0;
    Fh = SHA512_IV[10] | 0;
    Fl = SHA512_IV[11] | 0;
    Gh = SHA512_IV[12] | 0;
    Gl = SHA512_IV[13] | 0;
    Hh = SHA512_IV[14] | 0;
    Hl = SHA512_IV[15] | 0;
    constructor() {
      super(64);
    }
  };
  var sha256 = /* @__PURE__ */ createHasher(
    () => new _SHA256(),
    /* @__PURE__ */ oidNist(1)
  );
  var sha512 = /* @__PURE__ */ createHasher(
    () => new _SHA512(),
    /* @__PURE__ */ oidNist(3)
  );

  // node_modules/@noble/curves/utils.js
  var _0n = /* @__PURE__ */ BigInt(0);
  var _1n = /* @__PURE__ */ BigInt(1);
  function abool(value, title = "") {
    if (typeof value !== "boolean") {
      const prefix = title && `"${title}" `;
      throw new Error(prefix + "expected boolean, got type=" + typeof value);
    }
    return value;
  }
  function abignumber(n) {
    if (typeof n === "bigint") {
      if (!isPosBig(n))
        throw new Error("positive bigint expected, got " + n);
    } else
      anumber(n);
    return n;
  }
  function numberToHexUnpadded(num2) {
    const hex2 = abignumber(num2).toString(16);
    return hex2.length & 1 ? "0" + hex2 : hex2;
  }
  function hexToNumber(hex2) {
    if (typeof hex2 !== "string")
      throw new Error("hex string expected, got " + typeof hex2);
    return hex2 === "" ? _0n : BigInt("0x" + hex2);
  }
  function bytesToNumberBE(bytes) {
    return hexToNumber(bytesToHex(bytes));
  }
  function bytesToNumberLE(bytes) {
    return hexToNumber(bytesToHex(copyBytes(abytes(bytes)).reverse()));
  }
  function numberToBytesBE(n, len) {
    anumber(len);
    n = abignumber(n);
    const res = hexToBytes(n.toString(16).padStart(len * 2, "0"));
    if (res.length !== len)
      throw new Error("number too large");
    return res;
  }
  function numberToBytesLE(n, len) {
    return numberToBytesBE(n, len).reverse();
  }
  function copyBytes(bytes) {
    return Uint8Array.from(bytes);
  }
  function asciiToBytes(ascii) {
    return Uint8Array.from(ascii, (c, i4) => {
      const charCode = c.charCodeAt(0);
      if (c.length !== 1 || charCode > 127) {
        throw new Error(`string contains non-ASCII character "${ascii[i4]}" with code ${charCode} at position ${i4}`);
      }
      return charCode;
    });
  }
  var isPosBig = (n) => typeof n === "bigint" && _0n <= n;
  function inRange(n, min, max) {
    return isPosBig(n) && isPosBig(min) && isPosBig(max) && min <= n && n < max;
  }
  function aInRange(title, n, min, max) {
    if (!inRange(n, min, max))
      throw new Error("expected valid " + title + ": " + min + " <= n < " + max + ", got " + n);
  }
  function bitLen(n) {
    let len;
    for (len = 0; n > _0n; n >>= _1n, len += 1)
      ;
    return len;
  }
  var bitMask = (n) => (_1n << BigInt(n)) - _1n;
  function createHmacDrbg(hashLen, qByteLen, hmacFn) {
    anumber(hashLen, "hashLen");
    anumber(qByteLen, "qByteLen");
    if (typeof hmacFn !== "function")
      throw new Error("hmacFn must be a function");
    const u8n = (len) => new Uint8Array(len);
    const NULL = Uint8Array.of();
    const byte0 = Uint8Array.of(0);
    const byte1 = Uint8Array.of(1);
    const _maxDrbgIters = 1e3;
    let v = u8n(hashLen);
    let k = u8n(hashLen);
    let i4 = 0;
    const reset = () => {
      v.fill(1);
      k.fill(0);
      i4 = 0;
    };
    const h = (...msgs) => hmacFn(k, concatBytes(v, ...msgs));
    const reseed = (seed = NULL) => {
      k = h(byte0, seed);
      v = h();
      if (seed.length === 0)
        return;
      k = h(byte1, seed);
      v = h();
    };
    const gen = () => {
      if (i4++ >= _maxDrbgIters)
        throw new Error("drbg: tried max amount of iterations");
      let len = 0;
      const out = [];
      while (len < qByteLen) {
        v = h();
        const sl = v.slice();
        out.push(sl);
        len += v.length;
      }
      return concatBytes(...out);
    };
    const genUntil = (seed, pred) => {
      reset();
      reseed(seed);
      let res = void 0;
      while (!(res = pred(gen())))
        reseed();
      reset();
      return res;
    };
    return genUntil;
  }
  function validateObject(object, fields = {}, optFields = {}) {
    if (!object || typeof object !== "object")
      throw new Error("expected valid options object");
    function checkField(fieldName, expectedType, isOpt) {
      const val = object[fieldName];
      if (isOpt && val === void 0)
        return;
      const current = typeof val;
      if (current !== expectedType || val === null)
        throw new Error(`param "${fieldName}" is invalid: expected ${expectedType}, got ${current}`);
    }
    const iter = (f, isOpt) => Object.entries(f).forEach(([k, v]) => checkField(k, v, isOpt));
    iter(fields, false);
    iter(optFields, true);
  }
  function memoized(fn) {
    const map = /* @__PURE__ */ new WeakMap();
    return (arg, ...args) => {
      const val = map.get(arg);
      if (val !== void 0)
        return val;
      const computed = fn(arg, ...args);
      map.set(arg, computed);
      return computed;
    };
  }

  // node_modules/@noble/curves/abstract/modular.js
  var _0n2 = /* @__PURE__ */ BigInt(0);
  var _1n2 = /* @__PURE__ */ BigInt(1);
  var _2n = /* @__PURE__ */ BigInt(2);
  var _3n = /* @__PURE__ */ BigInt(3);
  var _4n = /* @__PURE__ */ BigInt(4);
  var _5n = /* @__PURE__ */ BigInt(5);
  var _7n = /* @__PURE__ */ BigInt(7);
  var _8n = /* @__PURE__ */ BigInt(8);
  var _9n = /* @__PURE__ */ BigInt(9);
  var _16n = /* @__PURE__ */ BigInt(16);
  function mod(a, b) {
    const result = a % b;
    return result >= _0n2 ? result : b + result;
  }
  function pow2(x, power, modulo) {
    let res = x;
    while (power-- > _0n2) {
      res *= res;
      res %= modulo;
    }
    return res;
  }
  function invert(number, modulo) {
    if (number === _0n2)
      throw new Error("invert: expected non-zero number");
    if (modulo <= _0n2)
      throw new Error("invert: expected positive modulus, got " + modulo);
    let a = mod(number, modulo);
    let b = modulo;
    let x = _0n2, y = _1n2, u = _1n2, v = _0n2;
    while (a !== _0n2) {
      const q2 = b / a;
      const r = b % a;
      const m = x - u * q2;
      const n = y - v * q2;
      b = a, a = r, x = u, y = v, u = m, v = n;
    }
    const gcd2 = b;
    if (gcd2 !== _1n2)
      throw new Error("invert: does not exist");
    return mod(x, modulo);
  }
  function assertIsSquare(Fp, root, n) {
    if (!Fp.eql(Fp.sqr(root), n))
      throw new Error("Cannot find square root");
  }
  function sqrt3mod4(Fp, n) {
    const p1div4 = (Fp.ORDER + _1n2) / _4n;
    const root = Fp.pow(n, p1div4);
    assertIsSquare(Fp, root, n);
    return root;
  }
  function sqrt5mod8(Fp, n) {
    const p5div8 = (Fp.ORDER - _5n) / _8n;
    const n2 = Fp.mul(n, _2n);
    const v = Fp.pow(n2, p5div8);
    const nv = Fp.mul(n, v);
    const i4 = Fp.mul(Fp.mul(nv, _2n), v);
    const root = Fp.mul(nv, Fp.sub(i4, Fp.ONE));
    assertIsSquare(Fp, root, n);
    return root;
  }
  function sqrt9mod16(P) {
    const Fp_ = Field(P);
    const tn = tonelliShanks(P);
    const c1 = tn(Fp_, Fp_.neg(Fp_.ONE));
    const c2 = tn(Fp_, c1);
    const c3 = tn(Fp_, Fp_.neg(c1));
    const c4 = (P + _7n) / _16n;
    return (Fp, n) => {
      let tv1 = Fp.pow(n, c4);
      let tv2 = Fp.mul(tv1, c1);
      const tv3 = Fp.mul(tv1, c2);
      const tv4 = Fp.mul(tv1, c3);
      const e1 = Fp.eql(Fp.sqr(tv2), n);
      const e2 = Fp.eql(Fp.sqr(tv3), n);
      tv1 = Fp.cmov(tv1, tv2, e1);
      tv2 = Fp.cmov(tv4, tv3, e2);
      const e3 = Fp.eql(Fp.sqr(tv2), n);
      const root = Fp.cmov(tv1, tv2, e3);
      assertIsSquare(Fp, root, n);
      return root;
    };
  }
  function tonelliShanks(P) {
    if (P < _3n)
      throw new Error("sqrt is not defined for small field");
    let Q = P - _1n2;
    let S2 = 0;
    while (Q % _2n === _0n2) {
      Q /= _2n;
      S2++;
    }
    let Z = _2n;
    const _Fp = Field(P);
    while (FpLegendre(_Fp, Z) === 1) {
      if (Z++ > 1e3)
        throw new Error("Cannot find square root: probably non-prime P");
    }
    if (S2 === 1)
      return sqrt3mod4;
    let cc = _Fp.pow(Z, Q);
    const Q1div2 = (Q + _1n2) / _2n;
    return function tonelliSlow(Fp, n) {
      if (Fp.is0(n))
        return n;
      if (FpLegendre(Fp, n) !== 1)
        throw new Error("Cannot find square root");
      let M3 = S2;
      let c = Fp.mul(Fp.ONE, cc);
      let t = Fp.pow(n, Q);
      let R = Fp.pow(n, Q1div2);
      while (!Fp.eql(t, Fp.ONE)) {
        if (Fp.is0(t))
          return Fp.ZERO;
        let i4 = 1;
        let t_tmp = Fp.sqr(t);
        while (!Fp.eql(t_tmp, Fp.ONE)) {
          i4++;
          t_tmp = Fp.sqr(t_tmp);
          if (i4 === M3)
            throw new Error("Cannot find square root");
        }
        const exponent = _1n2 << BigInt(M3 - i4 - 1);
        const b = Fp.pow(c, exponent);
        M3 = i4;
        c = Fp.sqr(b);
        t = Fp.mul(t, c);
        R = Fp.mul(R, b);
      }
      return R;
    };
  }
  function FpSqrt(P) {
    if (P % _4n === _3n)
      return sqrt3mod4;
    if (P % _8n === _5n)
      return sqrt5mod8;
    if (P % _16n === _9n)
      return sqrt9mod16(P);
    return tonelliShanks(P);
  }
  var FIELD_FIELDS = [
    "create",
    "isValid",
    "is0",
    "neg",
    "inv",
    "sqrt",
    "sqr",
    "eql",
    "add",
    "sub",
    "mul",
    "pow",
    "div",
    "addN",
    "subN",
    "mulN",
    "sqrN"
  ];
  function validateField(field) {
    const initial = {
      ORDER: "bigint",
      BYTES: "number",
      BITS: "number"
    };
    const opts = FIELD_FIELDS.reduce((map, val) => {
      map[val] = "function";
      return map;
    }, initial);
    validateObject(field, opts);
    return field;
  }
  function FpPow(Fp, num2, power) {
    if (power < _0n2)
      throw new Error("invalid exponent, negatives unsupported");
    if (power === _0n2)
      return Fp.ONE;
    if (power === _1n2)
      return num2;
    let p = Fp.ONE;
    let d = num2;
    while (power > _0n2) {
      if (power & _1n2)
        p = Fp.mul(p, d);
      d = Fp.sqr(d);
      power >>= _1n2;
    }
    return p;
  }
  function FpInvertBatch(Fp, nums, passZero = false) {
    const inverted = new Array(nums.length).fill(passZero ? Fp.ZERO : void 0);
    const multipliedAcc = nums.reduce((acc, num2, i4) => {
      if (Fp.is0(num2))
        return acc;
      inverted[i4] = acc;
      return Fp.mul(acc, num2);
    }, Fp.ONE);
    const invertedAcc = Fp.inv(multipliedAcc);
    nums.reduceRight((acc, num2, i4) => {
      if (Fp.is0(num2))
        return acc;
      inverted[i4] = Fp.mul(acc, inverted[i4]);
      return Fp.mul(acc, num2);
    }, invertedAcc);
    return inverted;
  }
  function FpLegendre(Fp, n) {
    const p1mod2 = (Fp.ORDER - _1n2) / _2n;
    const powered = Fp.pow(n, p1mod2);
    const yes = Fp.eql(powered, Fp.ONE);
    const zero = Fp.eql(powered, Fp.ZERO);
    const no = Fp.eql(powered, Fp.neg(Fp.ONE));
    if (!yes && !zero && !no)
      throw new Error("invalid Legendre symbol result");
    return yes ? 1 : zero ? 0 : -1;
  }
  function nLength(n, nBitLength) {
    if (nBitLength !== void 0)
      anumber(nBitLength);
    const _nBitLength = nBitLength !== void 0 ? nBitLength : n.toString(2).length;
    const nByteLength = Math.ceil(_nBitLength / 8);
    return { nBitLength: _nBitLength, nByteLength };
  }
  var _Field = class {
    ORDER;
    BITS;
    BYTES;
    isLE;
    ZERO = _0n2;
    ONE = _1n2;
    _lengths;
    _sqrt;
    // cached sqrt
    _mod;
    constructor(ORDER, opts = {}) {
      if (ORDER <= _0n2)
        throw new Error("invalid field: expected ORDER > 0, got " + ORDER);
      let _nbitLength = void 0;
      this.isLE = false;
      if (opts != null && typeof opts === "object") {
        if (typeof opts.BITS === "number")
          _nbitLength = opts.BITS;
        if (typeof opts.sqrt === "function")
          this.sqrt = opts.sqrt;
        if (typeof opts.isLE === "boolean")
          this.isLE = opts.isLE;
        if (opts.allowedLengths)
          this._lengths = opts.allowedLengths?.slice();
        if (typeof opts.modFromBytes === "boolean")
          this._mod = opts.modFromBytes;
      }
      const { nBitLength, nByteLength } = nLength(ORDER, _nbitLength);
      if (nByteLength > 2048)
        throw new Error("invalid field: expected ORDER of <= 2048 bytes");
      this.ORDER = ORDER;
      this.BITS = nBitLength;
      this.BYTES = nByteLength;
      this._sqrt = void 0;
      Object.preventExtensions(this);
    }
    create(num2) {
      return mod(num2, this.ORDER);
    }
    isValid(num2) {
      if (typeof num2 !== "bigint")
        throw new Error("invalid field element: expected bigint, got " + typeof num2);
      return _0n2 <= num2 && num2 < this.ORDER;
    }
    is0(num2) {
      return num2 === _0n2;
    }
    // is valid and invertible
    isValidNot0(num2) {
      return !this.is0(num2) && this.isValid(num2);
    }
    isOdd(num2) {
      return (num2 & _1n2) === _1n2;
    }
    neg(num2) {
      return mod(-num2, this.ORDER);
    }
    eql(lhs, rhs) {
      return lhs === rhs;
    }
    sqr(num2) {
      return mod(num2 * num2, this.ORDER);
    }
    add(lhs, rhs) {
      return mod(lhs + rhs, this.ORDER);
    }
    sub(lhs, rhs) {
      return mod(lhs - rhs, this.ORDER);
    }
    mul(lhs, rhs) {
      return mod(lhs * rhs, this.ORDER);
    }
    pow(num2, power) {
      return FpPow(this, num2, power);
    }
    div(lhs, rhs) {
      return mod(lhs * invert(rhs, this.ORDER), this.ORDER);
    }
    // Same as above, but doesn't normalize
    sqrN(num2) {
      return num2 * num2;
    }
    addN(lhs, rhs) {
      return lhs + rhs;
    }
    subN(lhs, rhs) {
      return lhs - rhs;
    }
    mulN(lhs, rhs) {
      return lhs * rhs;
    }
    inv(num2) {
      return invert(num2, this.ORDER);
    }
    sqrt(num2) {
      if (!this._sqrt)
        this._sqrt = FpSqrt(this.ORDER);
      return this._sqrt(this, num2);
    }
    toBytes(num2) {
      return this.isLE ? numberToBytesLE(num2, this.BYTES) : numberToBytesBE(num2, this.BYTES);
    }
    fromBytes(bytes, skipValidation = false) {
      abytes(bytes);
      const { _lengths: allowedLengths, BYTES, isLE: isLE2, ORDER, _mod: modFromBytes } = this;
      if (allowedLengths) {
        if (!allowedLengths.includes(bytes.length) || bytes.length > BYTES) {
          throw new Error("Field.fromBytes: expected " + allowedLengths + " bytes, got " + bytes.length);
        }
        const padded = new Uint8Array(BYTES);
        padded.set(bytes, isLE2 ? 0 : padded.length - bytes.length);
        bytes = padded;
      }
      if (bytes.length !== BYTES)
        throw new Error("Field.fromBytes: expected " + BYTES + " bytes, got " + bytes.length);
      let scalar = isLE2 ? bytesToNumberLE(bytes) : bytesToNumberBE(bytes);
      if (modFromBytes)
        scalar = mod(scalar, ORDER);
      if (!skipValidation) {
        if (!this.isValid(scalar))
          throw new Error("invalid field element: outside of range 0..ORDER");
      }
      return scalar;
    }
    // TODO: we don't need it here, move out to separate fn
    invertBatch(lst) {
      return FpInvertBatch(this, lst);
    }
    // We can't move this out because Fp6, Fp12 implement it
    // and it's unclear what to return in there.
    cmov(a, b, condition) {
      return condition ? b : a;
    }
  };
  function Field(ORDER, opts = {}) {
    return new _Field(ORDER, opts);
  }
  function getFieldBytesLength(fieldOrder) {
    if (typeof fieldOrder !== "bigint")
      throw new Error("field order must be bigint");
    const bitLength = fieldOrder.toString(2).length;
    return Math.ceil(bitLength / 8);
  }
  function getMinHashLength(fieldOrder) {
    const length = getFieldBytesLength(fieldOrder);
    return length + Math.ceil(length / 2);
  }
  function mapHashToField(key, fieldOrder, isLE2 = false) {
    abytes(key);
    const len = key.length;
    const fieldLen = getFieldBytesLength(fieldOrder);
    const minLen = getMinHashLength(fieldOrder);
    if (len < 16 || len < minLen || len > 1024)
      throw new Error("expected " + minLen + "-1024 bytes of input, got " + len);
    const num2 = isLE2 ? bytesToNumberLE(key) : bytesToNumberBE(key);
    const reduced = mod(num2, fieldOrder - _1n2) + _1n2;
    return isLE2 ? numberToBytesLE(reduced, fieldLen) : numberToBytesBE(reduced, fieldLen);
  }

  // node_modules/@noble/curves/abstract/curve.js
  var _0n3 = /* @__PURE__ */ BigInt(0);
  var _1n3 = /* @__PURE__ */ BigInt(1);
  function negateCt(condition, item) {
    const neg = item.negate();
    return condition ? neg : item;
  }
  function normalizeZ(c, points) {
    const invertedZs = FpInvertBatch(c.Fp, points.map((p) => p.Z));
    return points.map((p, i4) => c.fromAffine(p.toAffine(invertedZs[i4])));
  }
  function validateW(W, bits) {
    if (!Number.isSafeInteger(W) || W <= 0 || W > bits)
      throw new Error("invalid window size, expected [1.." + bits + "], got W=" + W);
  }
  function calcWOpts(W, scalarBits) {
    validateW(W, scalarBits);
    const windows = Math.ceil(scalarBits / W) + 1;
    const windowSize = 2 ** (W - 1);
    const maxNumber = 2 ** W;
    const mask = bitMask(W);
    const shiftBy = BigInt(W);
    return { windows, windowSize, mask, maxNumber, shiftBy };
  }
  function calcOffsets(n, window2, wOpts) {
    const { windowSize, mask, maxNumber, shiftBy } = wOpts;
    let wbits = Number(n & mask);
    let nextN = n >> shiftBy;
    if (wbits > windowSize) {
      wbits -= maxNumber;
      nextN += _1n3;
    }
    const offsetStart = window2 * windowSize;
    const offset = offsetStart + Math.abs(wbits) - 1;
    const isZero = wbits === 0;
    const isNeg = wbits < 0;
    const isNegF = window2 % 2 !== 0;
    const offsetF = offsetStart;
    return { nextN, offset, isZero, isNeg, isNegF, offsetF };
  }
  var pointPrecomputes = /* @__PURE__ */ new WeakMap();
  var pointWindowSizes = /* @__PURE__ */ new WeakMap();
  function getW(P) {
    return pointWindowSizes.get(P) || 1;
  }
  function assert0(n) {
    if (n !== _0n3)
      throw new Error("invalid wNAF");
  }
  var wNAF = class {
    BASE;
    ZERO;
    Fn;
    bits;
    // Parametrized with a given Point class (not individual point)
    constructor(Point2, bits) {
      this.BASE = Point2.BASE;
      this.ZERO = Point2.ZERO;
      this.Fn = Point2.Fn;
      this.bits = bits;
    }
    // non-const time multiplication ladder
    _unsafeLadder(elm, n, p = this.ZERO) {
      let d = elm;
      while (n > _0n3) {
        if (n & _1n3)
          p = p.add(d);
        d = d.double();
        n >>= _1n3;
      }
      return p;
    }
    /**
     * Creates a wNAF precomputation window. Used for caching.
     * Default window size is set by `utils.precompute()` and is equal to 8.
     * Number of precomputed points depends on the curve size:
     * 2^(𝑊−1) * (Math.ceil(𝑛 / 𝑊) + 1), where:
     * - 𝑊 is the window size
     * - 𝑛 is the bitlength of the curve order.
     * For a 256-bit curve and window size 8, the number of precomputed points is 128 * 33 = 4224.
     * @param point Point instance
     * @param W window size
     * @returns precomputed point tables flattened to a single array
     */
    precomputeWindow(point, W) {
      const { windows, windowSize } = calcWOpts(W, this.bits);
      const points = [];
      let p = point;
      let base = p;
      for (let window2 = 0; window2 < windows; window2++) {
        base = p;
        points.push(base);
        for (let i4 = 1; i4 < windowSize; i4++) {
          base = base.add(p);
          points.push(base);
        }
        p = base.double();
      }
      return points;
    }
    /**
     * Implements ec multiplication using precomputed tables and w-ary non-adjacent form.
     * More compact implementation:
     * https://github.com/paulmillr/noble-secp256k1/blob/47cb1669b6e506ad66b35fe7d76132ae97465da2/index.ts#L502-L541
     * @returns real and fake (for const-time) points
     */
    wNAF(W, precomputes, n) {
      if (!this.Fn.isValid(n))
        throw new Error("invalid scalar");
      let p = this.ZERO;
      let f = this.BASE;
      const wo = calcWOpts(W, this.bits);
      for (let window2 = 0; window2 < wo.windows; window2++) {
        const { nextN, offset, isZero, isNeg, isNegF, offsetF } = calcOffsets(n, window2, wo);
        n = nextN;
        if (isZero) {
          f = f.add(negateCt(isNegF, precomputes[offsetF]));
        } else {
          p = p.add(negateCt(isNeg, precomputes[offset]));
        }
      }
      assert0(n);
      return { p, f };
    }
    /**
     * Implements ec unsafe (non const-time) multiplication using precomputed tables and w-ary non-adjacent form.
     * @param acc accumulator point to add result of multiplication
     * @returns point
     */
    wNAFUnsafe(W, precomputes, n, acc = this.ZERO) {
      const wo = calcWOpts(W, this.bits);
      for (let window2 = 0; window2 < wo.windows; window2++) {
        if (n === _0n3)
          break;
        const { nextN, offset, isZero, isNeg } = calcOffsets(n, window2, wo);
        n = nextN;
        if (isZero) {
          continue;
        } else {
          const item = precomputes[offset];
          acc = acc.add(isNeg ? item.negate() : item);
        }
      }
      assert0(n);
      return acc;
    }
    getPrecomputes(W, point, transform) {
      let comp = pointPrecomputes.get(point);
      if (!comp) {
        comp = this.precomputeWindow(point, W);
        if (W !== 1) {
          if (typeof transform === "function")
            comp = transform(comp);
          pointPrecomputes.set(point, comp);
        }
      }
      return comp;
    }
    cached(point, scalar, transform) {
      const W = getW(point);
      return this.wNAF(W, this.getPrecomputes(W, point, transform), scalar);
    }
    unsafe(point, scalar, transform, prev2) {
      const W = getW(point);
      if (W === 1)
        return this._unsafeLadder(point, scalar, prev2);
      return this.wNAFUnsafe(W, this.getPrecomputes(W, point, transform), scalar, prev2);
    }
    // We calculate precomputes for elliptic curve point multiplication
    // using windowed method. This specifies window size and
    // stores precomputed values. Usually only base point would be precomputed.
    createCache(P, W) {
      validateW(W, this.bits);
      pointWindowSizes.set(P, W);
      pointPrecomputes.delete(P);
    }
    hasCache(elm) {
      return getW(elm) !== 1;
    }
  };
  function mulEndoUnsafe(Point2, point, k1, k2) {
    let acc = point;
    let p1 = Point2.ZERO;
    let p2 = Point2.ZERO;
    while (k1 > _0n3 || k2 > _0n3) {
      if (k1 & _1n3)
        p1 = p1.add(acc);
      if (k2 & _1n3)
        p2 = p2.add(acc);
      acc = acc.double();
      k1 >>= _1n3;
      k2 >>= _1n3;
    }
    return { p1, p2 };
  }
  function createField(order, field, isLE2) {
    if (field) {
      if (field.ORDER !== order)
        throw new Error("Field.ORDER must match order: Fp == p, Fn == n");
      validateField(field);
      return field;
    } else {
      return Field(order, { isLE: isLE2 });
    }
  }
  function createCurveFields(type, CURVE, curveOpts = {}, FpFnLE) {
    if (FpFnLE === void 0)
      FpFnLE = type === "edwards";
    if (!CURVE || typeof CURVE !== "object")
      throw new Error(`expected valid ${type} CURVE object`);
    for (const p of ["p", "n", "h"]) {
      const val = CURVE[p];
      if (!(typeof val === "bigint" && val > _0n3))
        throw new Error(`CURVE.${p} must be positive bigint`);
    }
    const Fp = createField(CURVE.p, curveOpts.Fp, FpFnLE);
    const Fn2 = createField(CURVE.n, curveOpts.Fn, FpFnLE);
    const _b = type === "weierstrass" ? "b" : "d";
    const params = ["Gx", "Gy", "a", _b];
    for (const p of params) {
      if (!Fp.isValid(CURVE[p]))
        throw new Error(`CURVE.${p} must be valid field element of CURVE.Fp`);
    }
    CURVE = Object.freeze(Object.assign({}, CURVE));
    return { CURVE, Fp, Fn: Fn2 };
  }
  function createKeygen(randomSecretKey, getPublicKey4) {
    return function keygen(seed) {
      const secretKey = randomSecretKey(seed);
      return { secretKey, publicKey: getPublicKey4(secretKey) };
    };
  }

  // node_modules/@noble/hashes/hmac.js
  var _HMAC = class {
    oHash;
    iHash;
    blockLen;
    outputLen;
    finished = false;
    destroyed = false;
    constructor(hash2, key) {
      ahash(hash2);
      abytes(key, void 0, "key");
      this.iHash = hash2.create();
      if (typeof this.iHash.update !== "function")
        throw new Error("Expected instance of class which extends utils.Hash");
      this.blockLen = this.iHash.blockLen;
      this.outputLen = this.iHash.outputLen;
      const blockLen = this.blockLen;
      const pad3 = new Uint8Array(blockLen);
      pad3.set(key.length > blockLen ? hash2.create().update(key).digest() : key);
      for (let i4 = 0; i4 < pad3.length; i4++)
        pad3[i4] ^= 54;
      this.iHash.update(pad3);
      this.oHash = hash2.create();
      for (let i4 = 0; i4 < pad3.length; i4++)
        pad3[i4] ^= 54 ^ 92;
      this.oHash.update(pad3);
      clean(pad3);
    }
    update(buf) {
      aexists(this);
      this.iHash.update(buf);
      return this;
    }
    digestInto(out) {
      aexists(this);
      abytes(out, this.outputLen, "output");
      this.finished = true;
      this.iHash.digestInto(out);
      this.oHash.update(out);
      this.oHash.digestInto(out);
      this.destroy();
    }
    digest() {
      const out = new Uint8Array(this.oHash.outputLen);
      this.digestInto(out);
      return out;
    }
    _cloneInto(to) {
      to ||= Object.create(Object.getPrototypeOf(this), {});
      const { oHash, iHash, finished, destroyed, blockLen, outputLen } = this;
      to = to;
      to.finished = finished;
      to.destroyed = destroyed;
      to.blockLen = blockLen;
      to.outputLen = outputLen;
      to.oHash = oHash._cloneInto(to.oHash);
      to.iHash = iHash._cloneInto(to.iHash);
      return to;
    }
    clone() {
      return this._cloneInto();
    }
    destroy() {
      this.destroyed = true;
      this.oHash.destroy();
      this.iHash.destroy();
    }
  };
  var hmac = (hash2, key, message) => new _HMAC(hash2, key).update(message).digest();
  hmac.create = (hash2, key) => new _HMAC(hash2, key);

  // node_modules/@noble/curves/abstract/weierstrass.js
  var divNearest = (num2, den) => (num2 + (num2 >= 0 ? den : -den) / _2n2) / den;
  function _splitEndoScalar(k, basis, n) {
    const [[a1, b1], [a2, b2]] = basis;
    const c1 = divNearest(b2 * k, n);
    const c2 = divNearest(-b1 * k, n);
    let k1 = k - c1 * a1 - c2 * a2;
    let k2 = -c1 * b1 - c2 * b2;
    const k1neg = k1 < _0n4;
    const k2neg = k2 < _0n4;
    if (k1neg)
      k1 = -k1;
    if (k2neg)
      k2 = -k2;
    const MAX_NUM = bitMask(Math.ceil(bitLen(n) / 2)) + _1n4;
    if (k1 < _0n4 || k1 >= MAX_NUM || k2 < _0n4 || k2 >= MAX_NUM) {
      throw new Error("splitScalar (endomorphism): failed, k=" + k);
    }
    return { k1neg, k1, k2neg, k2 };
  }
  function validateSigFormat(format) {
    if (!["compact", "recovered", "der"].includes(format))
      throw new Error('Signature format must be "compact", "recovered", or "der"');
    return format;
  }
  function validateSigOpts(opts, def) {
    const optsn = {};
    for (let optName of Object.keys(def)) {
      optsn[optName] = opts[optName] === void 0 ? def[optName] : opts[optName];
    }
    abool(optsn.lowS, "lowS");
    abool(optsn.prehash, "prehash");
    if (optsn.format !== void 0)
      validateSigFormat(optsn.format);
    return optsn;
  }
  var DERErr = class extends Error {
    constructor(m = "") {
      super(m);
    }
  };
  var DER = {
    // asn.1 DER encoding utils
    Err: DERErr,
    // Basic building block is TLV (Tag-Length-Value)
    _tlv: {
      encode: (tag, data) => {
        const { Err: E } = DER;
        if (tag < 0 || tag > 256)
          throw new E("tlv.encode: wrong tag");
        if (data.length & 1)
          throw new E("tlv.encode: unpadded data");
        const dataLen = data.length / 2;
        const len = numberToHexUnpadded(dataLen);
        if (len.length / 2 & 128)
          throw new E("tlv.encode: long form length too big");
        const lenLen = dataLen > 127 ? numberToHexUnpadded(len.length / 2 | 128) : "";
        const t = numberToHexUnpadded(tag);
        return t + lenLen + len + data;
      },
      // v - value, l - left bytes (unparsed)
      decode(tag, data) {
        const { Err: E } = DER;
        let pos = 0;
        if (tag < 0 || tag > 256)
          throw new E("tlv.encode: wrong tag");
        if (data.length < 2 || data[pos++] !== tag)
          throw new E("tlv.decode: wrong tlv");
        const first = data[pos++];
        const isLong = !!(first & 128);
        let length = 0;
        if (!isLong)
          length = first;
        else {
          const lenLen = first & 127;
          if (!lenLen)
            throw new E("tlv.decode(long): indefinite length not supported");
          if (lenLen > 4)
            throw new E("tlv.decode(long): byte length is too big");
          const lengthBytes = data.subarray(pos, pos + lenLen);
          if (lengthBytes.length !== lenLen)
            throw new E("tlv.decode: length bytes not complete");
          if (lengthBytes[0] === 0)
            throw new E("tlv.decode(long): zero leftmost byte");
          for (const b of lengthBytes)
            length = length << 8 | b;
          pos += lenLen;
          if (length < 128)
            throw new E("tlv.decode(long): not minimal encoding");
        }
        const v = data.subarray(pos, pos + length);
        if (v.length !== length)
          throw new E("tlv.decode: wrong value length");
        return { v, l: data.subarray(pos + length) };
      }
    },
    // https://crypto.stackexchange.com/a/57734 Leftmost bit of first byte is 'negative' flag,
    // since we always use positive integers here. It must always be empty:
    // - add zero byte if exists
    // - if next byte doesn't have a flag, leading zero is not allowed (minimal encoding)
    _int: {
      encode(num2) {
        const { Err: E } = DER;
        if (num2 < _0n4)
          throw new E("integer: negative integers are not allowed");
        let hex2 = numberToHexUnpadded(num2);
        if (Number.parseInt(hex2[0], 16) & 8)
          hex2 = "00" + hex2;
        if (hex2.length & 1)
          throw new E("unexpected DER parsing assertion: unpadded hex");
        return hex2;
      },
      decode(data) {
        const { Err: E } = DER;
        if (data[0] & 128)
          throw new E("invalid signature integer: negative");
        if (data[0] === 0 && !(data[1] & 128))
          throw new E("invalid signature integer: unnecessary leading zero");
        return bytesToNumberBE(data);
      }
    },
    toSig(bytes) {
      const { Err: E, _int: int, _tlv: tlv } = DER;
      const data = abytes(bytes, void 0, "signature");
      const { v: seqBytes, l: seqLeftBytes } = tlv.decode(48, data);
      if (seqLeftBytes.length)
        throw new E("invalid signature: left bytes after parsing");
      const { v: rBytes, l: rLeftBytes } = tlv.decode(2, seqBytes);
      const { v: sBytes, l: sLeftBytes } = tlv.decode(2, rLeftBytes);
      if (sLeftBytes.length)
        throw new E("invalid signature: left bytes after parsing");
      return { r: int.decode(rBytes), s: int.decode(sBytes) };
    },
    hexFromSig(sig) {
      const { _tlv: tlv, _int: int } = DER;
      const rs = tlv.encode(2, int.encode(sig.r));
      const ss = tlv.encode(2, int.encode(sig.s));
      const seq = rs + ss;
      return tlv.encode(48, seq);
    }
  };
  var _0n4 = BigInt(0);
  var _1n4 = BigInt(1);
  var _2n2 = BigInt(2);
  var _3n2 = BigInt(3);
  var _4n2 = BigInt(4);
  function weierstrass(params, extraOpts = {}) {
    const validated = createCurveFields("weierstrass", params, extraOpts);
    const { Fp, Fn: Fn2 } = validated;
    let CURVE = validated.CURVE;
    const { h: cofactor, n: CURVE_ORDER } = CURVE;
    validateObject(extraOpts, {}, {
      allowInfinityPoint: "boolean",
      clearCofactor: "function",
      isTorsionFree: "function",
      fromBytes: "function",
      toBytes: "function",
      endo: "object"
    });
    const { endo } = extraOpts;
    if (endo) {
      if (!Fp.is0(CURVE.a) || typeof endo.beta !== "bigint" || !Array.isArray(endo.basises)) {
        throw new Error('invalid endo: expected "beta": bigint and "basises": array');
      }
    }
    const lengths = getWLengths(Fp, Fn2);
    function assertCompressionIsSupported() {
      if (!Fp.isOdd)
        throw new Error("compression is not supported: Field does not have .isOdd()");
    }
    function pointToBytes2(_c, point, isCompressed) {
      const { x, y } = point.toAffine();
      const bx = Fp.toBytes(x);
      abool(isCompressed, "isCompressed");
      if (isCompressed) {
        assertCompressionIsSupported();
        const hasEvenY = !Fp.isOdd(y);
        return concatBytes(pprefix(hasEvenY), bx);
      } else {
        return concatBytes(Uint8Array.of(4), bx, Fp.toBytes(y));
      }
    }
    function pointFromBytes(bytes) {
      abytes(bytes, void 0, "Point");
      const { publicKey: comp, publicKeyUncompressed: uncomp } = lengths;
      const length = bytes.length;
      const head2 = bytes[0];
      const tail = bytes.subarray(1);
      if (length === comp && (head2 === 2 || head2 === 3)) {
        const x = Fp.fromBytes(tail);
        if (!Fp.isValid(x))
          throw new Error("bad point: is not on curve, wrong x");
        const y2 = weierstrassEquation(x);
        let y;
        try {
          y = Fp.sqrt(y2);
        } catch (sqrtError) {
          const err = sqrtError instanceof Error ? ": " + sqrtError.message : "";
          throw new Error("bad point: is not on curve, sqrt error" + err);
        }
        assertCompressionIsSupported();
        const evenY = Fp.isOdd(y);
        const evenH = (head2 & 1) === 1;
        if (evenH !== evenY)
          y = Fp.neg(y);
        return { x, y };
      } else if (length === uncomp && head2 === 4) {
        const L2 = Fp.BYTES;
        const x = Fp.fromBytes(tail.subarray(0, L2));
        const y = Fp.fromBytes(tail.subarray(L2, L2 * 2));
        if (!isValidXY(x, y))
          throw new Error("bad point: is not on curve");
        return { x, y };
      } else {
        throw new Error(`bad point: got length ${length}, expected compressed=${comp} or uncompressed=${uncomp}`);
      }
    }
    const encodePoint = extraOpts.toBytes || pointToBytes2;
    const decodePoint = extraOpts.fromBytes || pointFromBytes;
    function weierstrassEquation(x) {
      const x2 = Fp.sqr(x);
      const x3 = Fp.mul(x2, x);
      return Fp.add(Fp.add(x3, Fp.mul(x, CURVE.a)), CURVE.b);
    }
    function isValidXY(x, y) {
      const left = Fp.sqr(y);
      const right = weierstrassEquation(x);
      return Fp.eql(left, right);
    }
    if (!isValidXY(CURVE.Gx, CURVE.Gy))
      throw new Error("bad curve params: generator point");
    const _4a3 = Fp.mul(Fp.pow(CURVE.a, _3n2), _4n2);
    const _27b2 = Fp.mul(Fp.sqr(CURVE.b), BigInt(27));
    if (Fp.is0(Fp.add(_4a3, _27b2)))
      throw new Error("bad curve params: a or b");
    function acoord(title, n, banZero = false) {
      if (!Fp.isValid(n) || banZero && Fp.is0(n))
        throw new Error(`bad point coordinate ${title}`);
      return n;
    }
    function aprjpoint(other) {
      if (!(other instanceof Point2))
        throw new Error("Weierstrass Point expected");
    }
    function splitEndoScalarN(k) {
      if (!endo || !endo.basises)
        throw new Error("no endo");
      return _splitEndoScalar(k, endo.basises, Fn2.ORDER);
    }
    const toAffineMemo = memoized((p, iz) => {
      const { X, Y, Z } = p;
      if (Fp.eql(Z, Fp.ONE))
        return { x: X, y: Y };
      const is0 = p.is0();
      if (iz == null)
        iz = is0 ? Fp.ONE : Fp.inv(Z);
      const x = Fp.mul(X, iz);
      const y = Fp.mul(Y, iz);
      const zz = Fp.mul(Z, iz);
      if (is0)
        return { x: Fp.ZERO, y: Fp.ZERO };
      if (!Fp.eql(zz, Fp.ONE))
        throw new Error("invZ was invalid");
      return { x, y };
    });
    const assertValidMemo = memoized((p) => {
      if (p.is0()) {
        if (extraOpts.allowInfinityPoint && !Fp.is0(p.Y))
          return;
        throw new Error("bad point: ZERO");
      }
      const { x, y } = p.toAffine();
      if (!Fp.isValid(x) || !Fp.isValid(y))
        throw new Error("bad point: x or y not field elements");
      if (!isValidXY(x, y))
        throw new Error("bad point: equation left != right");
      if (!p.isTorsionFree())
        throw new Error("bad point: not in prime-order subgroup");
      return true;
    });
    function finishEndo(endoBeta, k1p, k2p, k1neg, k2neg) {
      k2p = new Point2(Fp.mul(k2p.X, endoBeta), k2p.Y, k2p.Z);
      k1p = negateCt(k1neg, k1p);
      k2p = negateCt(k2neg, k2p);
      return k1p.add(k2p);
    }
    class Point2 {
      // base / generator point
      static BASE = new Point2(CURVE.Gx, CURVE.Gy, Fp.ONE);
      // zero / infinity / identity point
      static ZERO = new Point2(Fp.ZERO, Fp.ONE, Fp.ZERO);
      // 0, 1, 0
      // math field
      static Fp = Fp;
      // scalar field
      static Fn = Fn2;
      X;
      Y;
      Z;
      /** Does NOT validate if the point is valid. Use `.assertValidity()`. */
      constructor(X, Y, Z) {
        this.X = acoord("x", X);
        this.Y = acoord("y", Y, true);
        this.Z = acoord("z", Z);
        Object.freeze(this);
      }
      static CURVE() {
        return CURVE;
      }
      /** Does NOT validate if the point is valid. Use `.assertValidity()`. */
      static fromAffine(p) {
        const { x, y } = p || {};
        if (!p || !Fp.isValid(x) || !Fp.isValid(y))
          throw new Error("invalid affine point");
        if (p instanceof Point2)
          throw new Error("projective point not allowed");
        if (Fp.is0(x) && Fp.is0(y))
          return Point2.ZERO;
        return new Point2(x, y, Fp.ONE);
      }
      static fromBytes(bytes) {
        const P = Point2.fromAffine(decodePoint(abytes(bytes, void 0, "point")));
        P.assertValidity();
        return P;
      }
      static fromHex(hex2) {
        return Point2.fromBytes(hexToBytes(hex2));
      }
      get x() {
        return this.toAffine().x;
      }
      get y() {
        return this.toAffine().y;
      }
      /**
       *
       * @param windowSize
       * @param isLazy true will defer table computation until the first multiplication
       * @returns
       */
      precompute(windowSize = 8, isLazy = true) {
        wnaf.createCache(this, windowSize);
        if (!isLazy)
          this.multiply(_3n2);
        return this;
      }
      // TODO: return `this`
      /** A point on curve is valid if it conforms to equation. */
      assertValidity() {
        assertValidMemo(this);
      }
      hasEvenY() {
        const { y } = this.toAffine();
        if (!Fp.isOdd)
          throw new Error("Field doesn't support isOdd");
        return !Fp.isOdd(y);
      }
      /** Compare one point to another. */
      equals(other) {
        aprjpoint(other);
        const { X: X1, Y: Y1, Z: Z1 } = this;
        const { X: X2, Y: Y2, Z: Z2 } = other;
        const U1 = Fp.eql(Fp.mul(X1, Z2), Fp.mul(X2, Z1));
        const U2 = Fp.eql(Fp.mul(Y1, Z2), Fp.mul(Y2, Z1));
        return U1 && U2;
      }
      /** Flips point to one corresponding to (x, -y) in Affine coordinates. */
      negate() {
        return new Point2(this.X, Fp.neg(this.Y), this.Z);
      }
      // Renes-Costello-Batina exception-free doubling formula.
      // There is 30% faster Jacobian formula, but it is not complete.
      // https://eprint.iacr.org/2015/1060, algorithm 3
      // Cost: 8M + 3S + 3*a + 2*b3 + 15add.
      double() {
        const { a, b } = CURVE;
        const b3 = Fp.mul(b, _3n2);
        const { X: X1, Y: Y1, Z: Z1 } = this;
        let X3 = Fp.ZERO, Y3 = Fp.ZERO, Z3 = Fp.ZERO;
        let t0 = Fp.mul(X1, X1);
        let t1 = Fp.mul(Y1, Y1);
        let t2 = Fp.mul(Z1, Z1);
        let t3 = Fp.mul(X1, Y1);
        t3 = Fp.add(t3, t3);
        Z3 = Fp.mul(X1, Z1);
        Z3 = Fp.add(Z3, Z3);
        X3 = Fp.mul(a, Z3);
        Y3 = Fp.mul(b3, t2);
        Y3 = Fp.add(X3, Y3);
        X3 = Fp.sub(t1, Y3);
        Y3 = Fp.add(t1, Y3);
        Y3 = Fp.mul(X3, Y3);
        X3 = Fp.mul(t3, X3);
        Z3 = Fp.mul(b3, Z3);
        t2 = Fp.mul(a, t2);
        t3 = Fp.sub(t0, t2);
        t3 = Fp.mul(a, t3);
        t3 = Fp.add(t3, Z3);
        Z3 = Fp.add(t0, t0);
        t0 = Fp.add(Z3, t0);
        t0 = Fp.add(t0, t2);
        t0 = Fp.mul(t0, t3);
        Y3 = Fp.add(Y3, t0);
        t2 = Fp.mul(Y1, Z1);
        t2 = Fp.add(t2, t2);
        t0 = Fp.mul(t2, t3);
        X3 = Fp.sub(X3, t0);
        Z3 = Fp.mul(t2, t1);
        Z3 = Fp.add(Z3, Z3);
        Z3 = Fp.add(Z3, Z3);
        return new Point2(X3, Y3, Z3);
      }
      // Renes-Costello-Batina exception-free addition formula.
      // There is 30% faster Jacobian formula, but it is not complete.
      // https://eprint.iacr.org/2015/1060, algorithm 1
      // Cost: 12M + 0S + 3*a + 3*b3 + 23add.
      add(other) {
        aprjpoint(other);
        const { X: X1, Y: Y1, Z: Z1 } = this;
        const { X: X2, Y: Y2, Z: Z2 } = other;
        let X3 = Fp.ZERO, Y3 = Fp.ZERO, Z3 = Fp.ZERO;
        const a = CURVE.a;
        const b3 = Fp.mul(CURVE.b, _3n2);
        let t0 = Fp.mul(X1, X2);
        let t1 = Fp.mul(Y1, Y2);
        let t2 = Fp.mul(Z1, Z2);
        let t3 = Fp.add(X1, Y1);
        let t4 = Fp.add(X2, Y2);
        t3 = Fp.mul(t3, t4);
        t4 = Fp.add(t0, t1);
        t3 = Fp.sub(t3, t4);
        t4 = Fp.add(X1, Z1);
        let t5 = Fp.add(X2, Z2);
        t4 = Fp.mul(t4, t5);
        t5 = Fp.add(t0, t2);
        t4 = Fp.sub(t4, t5);
        t5 = Fp.add(Y1, Z1);
        X3 = Fp.add(Y2, Z2);
        t5 = Fp.mul(t5, X3);
        X3 = Fp.add(t1, t2);
        t5 = Fp.sub(t5, X3);
        Z3 = Fp.mul(a, t4);
        X3 = Fp.mul(b3, t2);
        Z3 = Fp.add(X3, Z3);
        X3 = Fp.sub(t1, Z3);
        Z3 = Fp.add(t1, Z3);
        Y3 = Fp.mul(X3, Z3);
        t1 = Fp.add(t0, t0);
        t1 = Fp.add(t1, t0);
        t2 = Fp.mul(a, t2);
        t4 = Fp.mul(b3, t4);
        t1 = Fp.add(t1, t2);
        t2 = Fp.sub(t0, t2);
        t2 = Fp.mul(a, t2);
        t4 = Fp.add(t4, t2);
        t0 = Fp.mul(t1, t4);
        Y3 = Fp.add(Y3, t0);
        t0 = Fp.mul(t5, t4);
        X3 = Fp.mul(t3, X3);
        X3 = Fp.sub(X3, t0);
        t0 = Fp.mul(t3, t1);
        Z3 = Fp.mul(t5, Z3);
        Z3 = Fp.add(Z3, t0);
        return new Point2(X3, Y3, Z3);
      }
      subtract(other) {
        return this.add(other.negate());
      }
      is0() {
        return this.equals(Point2.ZERO);
      }
      /**
       * Constant time multiplication.
       * Uses wNAF method. Windowed method may be 10% faster,
       * but takes 2x longer to generate and consumes 2x memory.
       * Uses precomputes when available.
       * Uses endomorphism for Koblitz curves.
       * @param scalar by which the point would be multiplied
       * @returns New point
       */
      multiply(scalar) {
        const { endo: endo2 } = extraOpts;
        if (!Fn2.isValidNot0(scalar))
          throw new Error("invalid scalar: out of range");
        let point, fake;
        const mul = (n) => wnaf.cached(this, n, (p) => normalizeZ(Point2, p));
        if (endo2) {
          const { k1neg, k1, k2neg, k2 } = splitEndoScalarN(scalar);
          const { p: k1p, f: k1f } = mul(k1);
          const { p: k2p, f: k2f } = mul(k2);
          fake = k1f.add(k2f);
          point = finishEndo(endo2.beta, k1p, k2p, k1neg, k2neg);
        } else {
          const { p, f } = mul(scalar);
          point = p;
          fake = f;
        }
        return normalizeZ(Point2, [point, fake])[0];
      }
      /**
       * Non-constant-time multiplication. Uses double-and-add algorithm.
       * It's faster, but should only be used when you don't care about
       * an exposed secret key e.g. sig verification, which works over *public* keys.
       */
      multiplyUnsafe(sc) {
        const { endo: endo2 } = extraOpts;
        const p = this;
        if (!Fn2.isValid(sc))
          throw new Error("invalid scalar: out of range");
        if (sc === _0n4 || p.is0())
          return Point2.ZERO;
        if (sc === _1n4)
          return p;
        if (wnaf.hasCache(this))
          return this.multiply(sc);
        if (endo2) {
          const { k1neg, k1, k2neg, k2 } = splitEndoScalarN(sc);
          const { p1, p2 } = mulEndoUnsafe(Point2, p, k1, k2);
          return finishEndo(endo2.beta, p1, p2, k1neg, k2neg);
        } else {
          return wnaf.unsafe(p, sc);
        }
      }
      /**
       * Converts Projective point to affine (x, y) coordinates.
       * @param invertedZ Z^-1 (inverted zero) - optional, precomputation is useful for invertBatch
       */
      toAffine(invertedZ) {
        return toAffineMemo(this, invertedZ);
      }
      /**
       * Checks whether Point is free of torsion elements (is in prime subgroup).
       * Always torsion-free for cofactor=1 curves.
       */
      isTorsionFree() {
        const { isTorsionFree } = extraOpts;
        if (cofactor === _1n4)
          return true;
        if (isTorsionFree)
          return isTorsionFree(Point2, this);
        return wnaf.unsafe(this, CURVE_ORDER).is0();
      }
      clearCofactor() {
        const { clearCofactor } = extraOpts;
        if (cofactor === _1n4)
          return this;
        if (clearCofactor)
          return clearCofactor(Point2, this);
        return this.multiplyUnsafe(cofactor);
      }
      isSmallOrder() {
        return this.multiplyUnsafe(cofactor).is0();
      }
      toBytes(isCompressed = true) {
        abool(isCompressed, "isCompressed");
        this.assertValidity();
        return encodePoint(Point2, this, isCompressed);
      }
      toHex(isCompressed = true) {
        return bytesToHex(this.toBytes(isCompressed));
      }
      toString() {
        return `<Point ${this.is0() ? "ZERO" : this.toHex()}>`;
      }
    }
    const bits = Fn2.BITS;
    const wnaf = new wNAF(Point2, extraOpts.endo ? Math.ceil(bits / 2) : bits);
    Point2.BASE.precompute(8);
    return Point2;
  }
  function pprefix(hasEvenY) {
    return Uint8Array.of(hasEvenY ? 2 : 3);
  }
  function getWLengths(Fp, Fn2) {
    return {
      secretKey: Fn2.BYTES,
      publicKey: 1 + Fp.BYTES,
      publicKeyUncompressed: 1 + 2 * Fp.BYTES,
      publicKeyHasPrefix: true,
      signature: 2 * Fn2.BYTES
    };
  }
  function ecdh(Point2, ecdhOpts = {}) {
    const { Fn: Fn2 } = Point2;
    const randomBytes_ = ecdhOpts.randomBytes || randomBytes;
    const lengths = Object.assign(getWLengths(Point2.Fp, Fn2), { seed: getMinHashLength(Fn2.ORDER) });
    function isValidSecretKey(secretKey) {
      try {
        const num2 = Fn2.fromBytes(secretKey);
        return Fn2.isValidNot0(num2);
      } catch (error2) {
        return false;
      }
    }
    function isValidPublicKey(publicKey, isCompressed) {
      const { publicKey: comp, publicKeyUncompressed } = lengths;
      try {
        const l = publicKey.length;
        if (isCompressed === true && l !== comp)
          return false;
        if (isCompressed === false && l !== publicKeyUncompressed)
          return false;
        return !!Point2.fromBytes(publicKey);
      } catch (error2) {
        return false;
      }
    }
    function randomSecretKey(seed = randomBytes_(lengths.seed)) {
      return mapHashToField(abytes(seed, lengths.seed, "seed"), Fn2.ORDER);
    }
    function getPublicKey4(secretKey, isCompressed = true) {
      return Point2.BASE.multiply(Fn2.fromBytes(secretKey)).toBytes(isCompressed);
    }
    function isProbPub(item) {
      const { secretKey, publicKey, publicKeyUncompressed } = lengths;
      if (!isBytes(item))
        return void 0;
      if ("_lengths" in Fn2 && Fn2._lengths || secretKey === publicKey)
        return void 0;
      const l = abytes(item, void 0, "key").length;
      return l === publicKey || l === publicKeyUncompressed;
    }
    function getSharedSecret(secretKeyA, publicKeyB, isCompressed = true) {
      if (isProbPub(secretKeyA) === true)
        throw new Error("first arg must be private key");
      if (isProbPub(publicKeyB) === false)
        throw new Error("second arg must be public key");
      const s = Fn2.fromBytes(secretKeyA);
      const b = Point2.fromBytes(publicKeyB);
      return b.multiply(s).toBytes(isCompressed);
    }
    const utils2 = {
      isValidSecretKey,
      isValidPublicKey,
      randomSecretKey
    };
    const keygen = createKeygen(randomSecretKey, getPublicKey4);
    return Object.freeze({ getPublicKey: getPublicKey4, getSharedSecret, keygen, Point: Point2, utils: utils2, lengths });
  }
  function ecdsa(Point2, hash2, ecdsaOpts = {}) {
    ahash(hash2);
    validateObject(ecdsaOpts, {}, {
      hmac: "function",
      lowS: "boolean",
      randomBytes: "function",
      bits2int: "function",
      bits2int_modN: "function"
    });
    ecdsaOpts = Object.assign({}, ecdsaOpts);
    const randomBytes3 = ecdsaOpts.randomBytes || randomBytes;
    const hmac2 = ecdsaOpts.hmac || ((key, msg) => hmac(hash2, key, msg));
    const { Fp, Fn: Fn2 } = Point2;
    const { ORDER: CURVE_ORDER, BITS: fnBits } = Fn2;
    const { keygen, getPublicKey: getPublicKey4, getSharedSecret, utils: utils2, lengths } = ecdh(Point2, ecdsaOpts);
    const defaultSigOpts = {
      prehash: true,
      lowS: typeof ecdsaOpts.lowS === "boolean" ? ecdsaOpts.lowS : true,
      format: "compact",
      extraEntropy: false
    };
    const hasLargeCofactor = CURVE_ORDER * _2n2 < Fp.ORDER;
    function isBiggerThanHalfOrder(number) {
      const HALF = CURVE_ORDER >> _1n4;
      return number > HALF;
    }
    function validateRS(title, num2) {
      if (!Fn2.isValidNot0(num2))
        throw new Error(`invalid signature ${title}: out of range 1..Point.Fn.ORDER`);
      return num2;
    }
    function assertSmallCofactor() {
      if (hasLargeCofactor)
        throw new Error('"recovered" sig type is not supported for cofactor >2 curves');
    }
    function validateSigLength(bytes, format) {
      validateSigFormat(format);
      const size = lengths.signature;
      const sizer = format === "compact" ? size : format === "recovered" ? size + 1 : void 0;
      return abytes(bytes, sizer);
    }
    class Signature {
      r;
      s;
      recovery;
      constructor(r, s, recovery) {
        this.r = validateRS("r", r);
        this.s = validateRS("s", s);
        if (recovery != null) {
          assertSmallCofactor();
          if (![0, 1, 2, 3].includes(recovery))
            throw new Error("invalid recovery id");
          this.recovery = recovery;
        }
        Object.freeze(this);
      }
      static fromBytes(bytes, format = defaultSigOpts.format) {
        validateSigLength(bytes, format);
        let recid;
        if (format === "der") {
          const { r: r2, s: s2 } = DER.toSig(abytes(bytes));
          return new Signature(r2, s2);
        }
        if (format === "recovered") {
          recid = bytes[0];
          format = "compact";
          bytes = bytes.subarray(1);
        }
        const L2 = lengths.signature / 2;
        const r = bytes.subarray(0, L2);
        const s = bytes.subarray(L2, L2 * 2);
        return new Signature(Fn2.fromBytes(r), Fn2.fromBytes(s), recid);
      }
      static fromHex(hex2, format) {
        return this.fromBytes(hexToBytes(hex2), format);
      }
      assertRecovery() {
        const { recovery } = this;
        if (recovery == null)
          throw new Error("invalid recovery id: must be present");
        return recovery;
      }
      addRecoveryBit(recovery) {
        return new Signature(this.r, this.s, recovery);
      }
      recoverPublicKey(messageHash) {
        const { r, s } = this;
        const recovery = this.assertRecovery();
        const radj = recovery === 2 || recovery === 3 ? r + CURVE_ORDER : r;
        if (!Fp.isValid(radj))
          throw new Error("invalid recovery id: sig.r+curve.n != R.x");
        const x = Fp.toBytes(radj);
        const R = Point2.fromBytes(concatBytes(pprefix((recovery & 1) === 0), x));
        const ir = Fn2.inv(radj);
        const h = bits2int_modN(abytes(messageHash, void 0, "msgHash"));
        const u1 = Fn2.create(-h * ir);
        const u2 = Fn2.create(s * ir);
        const Q = Point2.BASE.multiplyUnsafe(u1).add(R.multiplyUnsafe(u2));
        if (Q.is0())
          throw new Error("invalid recovery: point at infinify");
        Q.assertValidity();
        return Q;
      }
      // Signatures should be low-s, to prevent malleability.
      hasHighS() {
        return isBiggerThanHalfOrder(this.s);
      }
      toBytes(format = defaultSigOpts.format) {
        validateSigFormat(format);
        if (format === "der")
          return hexToBytes(DER.hexFromSig(this));
        const { r, s } = this;
        const rb = Fn2.toBytes(r);
        const sb = Fn2.toBytes(s);
        if (format === "recovered") {
          assertSmallCofactor();
          return concatBytes(Uint8Array.of(this.assertRecovery()), rb, sb);
        }
        return concatBytes(rb, sb);
      }
      toHex(format) {
        return bytesToHex(this.toBytes(format));
      }
    }
    const bits2int = ecdsaOpts.bits2int || function bits2int_def(bytes) {
      if (bytes.length > 8192)
        throw new Error("input is too large");
      const num2 = bytesToNumberBE(bytes);
      const delta = bytes.length * 8 - fnBits;
      return delta > 0 ? num2 >> BigInt(delta) : num2;
    };
    const bits2int_modN = ecdsaOpts.bits2int_modN || function bits2int_modN_def(bytes) {
      return Fn2.create(bits2int(bytes));
    };
    const ORDER_MASK = bitMask(fnBits);
    function int2octets(num2) {
      aInRange("num < 2^" + fnBits, num2, _0n4, ORDER_MASK);
      return Fn2.toBytes(num2);
    }
    function validateMsgAndHash(message, prehash) {
      abytes(message, void 0, "message");
      return prehash ? abytes(hash2(message), void 0, "prehashed message") : message;
    }
    function prepSig(message, secretKey, opts) {
      const { lowS, prehash, extraEntropy } = validateSigOpts(opts, defaultSigOpts);
      message = validateMsgAndHash(message, prehash);
      const h1int = bits2int_modN(message);
      const d = Fn2.fromBytes(secretKey);
      if (!Fn2.isValidNot0(d))
        throw new Error("invalid private key");
      const seedArgs = [int2octets(d), int2octets(h1int)];
      if (extraEntropy != null && extraEntropy !== false) {
        const e = extraEntropy === true ? randomBytes3(lengths.secretKey) : extraEntropy;
        seedArgs.push(abytes(e, void 0, "extraEntropy"));
      }
      const seed = concatBytes(...seedArgs);
      const m = h1int;
      function k2sig(kBytes) {
        const k = bits2int(kBytes);
        if (!Fn2.isValidNot0(k))
          return;
        const ik = Fn2.inv(k);
        const q2 = Point2.BASE.multiply(k).toAffine();
        const r = Fn2.create(q2.x);
        if (r === _0n4)
          return;
        const s = Fn2.create(ik * Fn2.create(m + r * d));
        if (s === _0n4)
          return;
        let recovery = (q2.x === r ? 0 : 2) | Number(q2.y & _1n4);
        let normS = s;
        if (lowS && isBiggerThanHalfOrder(s)) {
          normS = Fn2.neg(s);
          recovery ^= 1;
        }
        return new Signature(r, normS, hasLargeCofactor ? void 0 : recovery);
      }
      return { seed, k2sig };
    }
    function sign(message, secretKey, opts = {}) {
      const { seed, k2sig } = prepSig(message, secretKey, opts);
      const drbg = createHmacDrbg(hash2.outputLen, Fn2.BYTES, hmac2);
      const sig = drbg(seed, k2sig);
      return sig.toBytes(opts.format);
    }
    function verify(signature, message, publicKey, opts = {}) {
      const { lowS, prehash, format } = validateSigOpts(opts, defaultSigOpts);
      publicKey = abytes(publicKey, void 0, "publicKey");
      message = validateMsgAndHash(message, prehash);
      if (!isBytes(signature)) {
        const end = signature instanceof Signature ? ", use sig.toBytes()" : "";
        throw new Error("verify expects Uint8Array signature" + end);
      }
      validateSigLength(signature, format);
      try {
        const sig = Signature.fromBytes(signature, format);
        const P = Point2.fromBytes(publicKey);
        if (lowS && sig.hasHighS())
          return false;
        const { r, s } = sig;
        const h = bits2int_modN(message);
        const is = Fn2.inv(s);
        const u1 = Fn2.create(h * is);
        const u2 = Fn2.create(r * is);
        const R = Point2.BASE.multiplyUnsafe(u1).add(P.multiplyUnsafe(u2));
        if (R.is0())
          return false;
        const v = Fn2.create(R.x);
        return v === r;
      } catch (e) {
        return false;
      }
    }
    function recoverPublicKey(signature, message, opts = {}) {
      const { prehash } = validateSigOpts(opts, defaultSigOpts);
      message = validateMsgAndHash(message, prehash);
      return Signature.fromBytes(signature, "recovered").recoverPublicKey(message).toBytes();
    }
    return Object.freeze({
      keygen,
      getPublicKey: getPublicKey4,
      getSharedSecret,
      utils: utils2,
      lengths,
      Point: Point2,
      sign,
      verify,
      recoverPublicKey,
      Signature,
      hash: hash2
    });
  }

  // node_modules/@noble/curves/secp256k1.js
  var secp256k1_CURVE = {
    p: BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f"),
    n: BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"),
    h: BigInt(1),
    a: BigInt(0),
    b: BigInt(7),
    Gx: BigInt("0x79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798"),
    Gy: BigInt("0x483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8")
  };
  var secp256k1_ENDO = {
    beta: BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"),
    basises: [
      [BigInt("0x3086d221a7d46bcde86c90e49284eb15"), -BigInt("0xe4437ed6010e88286f547fa90abfe4c3")],
      [BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8"), BigInt("0x3086d221a7d46bcde86c90e49284eb15")]
    ]
  };
  var _0n5 = /* @__PURE__ */ BigInt(0);
  var _2n3 = /* @__PURE__ */ BigInt(2);
  function sqrtMod(y) {
    const P = secp256k1_CURVE.p;
    const _3n3 = BigInt(3), _6n = BigInt(6), _11n = BigInt(11), _22n = BigInt(22);
    const _23n = BigInt(23), _44n = BigInt(44), _88n = BigInt(88);
    const b2 = y * y * y % P;
    const b3 = b2 * b2 * y % P;
    const b6 = pow2(b3, _3n3, P) * b3 % P;
    const b9 = pow2(b6, _3n3, P) * b3 % P;
    const b11 = pow2(b9, _2n3, P) * b2 % P;
    const b22 = pow2(b11, _11n, P) * b11 % P;
    const b44 = pow2(b22, _22n, P) * b22 % P;
    const b88 = pow2(b44, _44n, P) * b44 % P;
    const b176 = pow2(b88, _88n, P) * b88 % P;
    const b220 = pow2(b176, _44n, P) * b44 % P;
    const b223 = pow2(b220, _3n3, P) * b3 % P;
    const t1 = pow2(b223, _23n, P) * b22 % P;
    const t2 = pow2(t1, _6n, P) * b2 % P;
    const root = pow2(t2, _2n3, P);
    if (!Fpk1.eql(Fpk1.sqr(root), y))
      throw new Error("Cannot find square root");
    return root;
  }
  var Fpk1 = Field(secp256k1_CURVE.p, { sqrt: sqrtMod });
  var Pointk1 = /* @__PURE__ */ weierstrass(secp256k1_CURVE, {
    Fp: Fpk1,
    endo: secp256k1_ENDO
  });
  var secp256k1 = /* @__PURE__ */ ecdsa(Pointk1, sha256);
  var TAGGED_HASH_PREFIXES = {};
  function taggedHash(tag, ...messages) {
    let tagP = TAGGED_HASH_PREFIXES[tag];
    if (tagP === void 0) {
      const tagH = sha256(asciiToBytes(tag));
      tagP = concatBytes(tagH, tagH);
      TAGGED_HASH_PREFIXES[tag] = tagP;
    }
    return sha256(concatBytes(tagP, ...messages));
  }
  var pointToBytes = (point) => point.toBytes(true).slice(1);
  var hasEven = (y) => y % _2n3 === _0n5;
  function schnorrGetExtPubKey(priv) {
    const { Fn: Fn2, BASE } = Pointk1;
    const d_ = Fn2.fromBytes(priv);
    const p = BASE.multiply(d_);
    const scalar = hasEven(p.y) ? d_ : Fn2.neg(d_);
    return { scalar, bytes: pointToBytes(p) };
  }
  function lift_x(x) {
    const Fp = Fpk1;
    if (!Fp.isValidNot0(x))
      throw new Error("invalid x: Fail if x \u2265 p");
    const xx = Fp.create(x * x);
    const c = Fp.create(xx * x + BigInt(7));
    let y = Fp.sqrt(c);
    if (!hasEven(y))
      y = Fp.neg(y);
    const p = Pointk1.fromAffine({ x, y });
    p.assertValidity();
    return p;
  }
  var num = bytesToNumberBE;
  function challenge(...args) {
    return Pointk1.Fn.create(num(taggedHash("BIP0340/challenge", ...args)));
  }
  function schnorrGetPublicKey(secretKey) {
    return schnorrGetExtPubKey(secretKey).bytes;
  }
  function schnorrSign(message, secretKey, auxRand = randomBytes(32)) {
    const { Fn: Fn2 } = Pointk1;
    const m = abytes(message, void 0, "message");
    const { bytes: px, scalar: d } = schnorrGetExtPubKey(secretKey);
    const a = abytes(auxRand, 32, "auxRand");
    const t = Fn2.toBytes(d ^ num(taggedHash("BIP0340/aux", a)));
    const rand = taggedHash("BIP0340/nonce", t, px, m);
    const { bytes: rx, scalar: k } = schnorrGetExtPubKey(rand);
    const e = challenge(rx, px, m);
    const sig = new Uint8Array(64);
    sig.set(rx, 0);
    sig.set(Fn2.toBytes(Fn2.create(k + e * d)), 32);
    if (!schnorrVerify(sig, m, px))
      throw new Error("sign: Invalid signature produced");
    return sig;
  }
  function schnorrVerify(signature, message, publicKey) {
    const { Fp, Fn: Fn2, BASE } = Pointk1;
    const sig = abytes(signature, 64, "signature");
    const m = abytes(message, void 0, "message");
    const pub = abytes(publicKey, 32, "publicKey");
    try {
      const P = lift_x(num(pub));
      const r = num(sig.subarray(0, 32));
      if (!Fp.isValidNot0(r))
        return false;
      const s = num(sig.subarray(32, 64));
      if (!Fn2.isValidNot0(s))
        return false;
      const e = challenge(Fn2.toBytes(r), pointToBytes(P), m);
      const R = BASE.multiplyUnsafe(s).add(P.multiplyUnsafe(Fn2.neg(e)));
      const { x, y } = R.toAffine();
      if (R.is0() || !hasEven(y) || x !== r)
        return false;
      return true;
    } catch (error2) {
      return false;
    }
  }
  var schnorr = /* @__PURE__ */ (() => {
    const size = 32;
    const seedLength = 48;
    const randomSecretKey = (seed = randomBytes(seedLength)) => {
      return mapHashToField(seed, secp256k1_CURVE.n);
    };
    return {
      keygen: createKeygen(randomSecretKey, schnorrGetPublicKey),
      getPublicKey: schnorrGetPublicKey,
      sign: schnorrSign,
      verify: schnorrVerify,
      Point: Pointk1,
      utils: {
        randomSecretKey,
        taggedHash,
        lift_x,
        pointToBytes
      },
      lengths: {
        secretKey: size,
        publicKey: size,
        publicKeyHasPrefix: false,
        signature: size * 2,
        seed: seedLength
      }
    };
  })();

  // node_modules/nostr-tools/lib/esm/pure.js
  var utf8Decoder = new TextDecoder("utf-8");
  var utf8Encoder = new TextEncoder();
  function isHex32(input) {
    if (input.length !== 64)
      return false;
    for (let i22 = 0; i22 < 64; i22++) {
      let cc = input.charCodeAt(i22);
      if (isNaN(cc) || cc < 48 || cc > 102 || cc > 57 && cc < 97) {
        return false;
      }
    }
    return true;
  }
  var verifiedSymbol = /* @__PURE__ */ Symbol("verified");
  var isRecord = (obj) => obj instanceof Object;
  function validateEvent(event) {
    if (!isRecord(event))
      return false;
    if (typeof event.kind !== "number")
      return false;
    if (typeof event.content !== "string")
      return false;
    if (typeof event.created_at !== "number")
      return false;
    if (typeof event.pubkey !== "string")
      return false;
    if (!isHex32(event.pubkey))
      return false;
    if (!Array.isArray(event.tags))
      return false;
    for (let i22 = 0; i22 < event.tags.length; i22++) {
      let tag = event.tags[i22];
      if (!Array.isArray(tag))
        return false;
      for (let j = 0; j < tag.length; j++) {
        if (typeof tag[j] !== "string")
          return false;
      }
    }
    return true;
  }
  var JS = class {
    generateSecretKey() {
      return schnorr.utils.randomSecretKey();
    }
    getPublicKey(secretKey) {
      return bytesToHex(schnorr.getPublicKey(secretKey));
    }
    finalizeEvent(t, secretKey) {
      const event = t;
      event.pubkey = bytesToHex(schnorr.getPublicKey(secretKey));
      event.id = getEventHash(event);
      event.sig = bytesToHex(schnorr.sign(hexToBytes(getEventHash(event)), secretKey));
      event[verifiedSymbol] = true;
      return event;
    }
    verifyEvent(event) {
      if (typeof event[verifiedSymbol] === "boolean")
        return event[verifiedSymbol];
      try {
        const hash2 = getEventHash(event);
        if (hash2 !== event.id) {
          event[verifiedSymbol] = false;
          return false;
        }
        const valid = schnorr.verify(hexToBytes(event.sig), hexToBytes(hash2), hexToBytes(event.pubkey));
        event[verifiedSymbol] = valid;
        return valid;
      } catch (err) {
        event[verifiedSymbol] = false;
        return false;
      }
    }
  };
  function serializeEvent(evt) {
    if (!validateEvent(evt))
      throw new Error("can't serialize event with wrong or missing properties");
    return JSON.stringify([0, evt.pubkey, evt.created_at, evt.kind, evt.tags, evt.content]);
  }
  function getEventHash(event) {
    let eventHash = sha256(utf8Encoder.encode(serializeEvent(event)));
    return bytesToHex(eventHash);
  }
  var i = new JS();
  var generateSecretKey = i.generateSecretKey;
  var getPublicKey = i.getPublicKey;
  var finalizeEvent = i.finalizeEvent;
  var verifyEvent = i.verifyEvent;

  // node_modules/nostr-tools/lib/esm/pool.js
  var utf8Decoder2 = new TextDecoder("utf-8");
  var utf8Encoder2 = new TextEncoder();
  function normalizeURL(url) {
    try {
      if (url.indexOf("://") === -1)
        url = "wss://" + url;
      let p = new URL(url);
      if (p.protocol === "http:")
        p.protocol = "ws:";
      else if (p.protocol === "https:")
        p.protocol = "wss:";
      p.pathname = p.pathname.replace(/\/+/g, "/");
      if (p.pathname.endsWith("/"))
        p.pathname = p.pathname.slice(0, -1);
      if (p.port === "80" && p.protocol === "ws:" || p.port === "443" && p.protocol === "wss:")
        p.port = "";
      p.searchParams.sort();
      p.hash = "";
      return p.toString();
    } catch (e) {
      throw new Error(`Invalid URL: ${url}`);
    }
  }
  function isHex322(input) {
    if (input.length !== 64)
      return false;
    for (let i22 = 0; i22 < 64; i22++) {
      let cc = input.charCodeAt(i22);
      if (isNaN(cc) || cc < 48 || cc > 102 || cc > 57 && cc < 97) {
        return false;
      }
    }
    return true;
  }
  var verifiedSymbol2 = /* @__PURE__ */ Symbol("verified");
  var isRecord2 = (obj) => obj instanceof Object;
  function validateEvent2(event) {
    if (!isRecord2(event))
      return false;
    if (typeof event.kind !== "number")
      return false;
    if (typeof event.content !== "string")
      return false;
    if (typeof event.created_at !== "number")
      return false;
    if (typeof event.pubkey !== "string")
      return false;
    if (!isHex322(event.pubkey))
      return false;
    if (!Array.isArray(event.tags))
      return false;
    for (let i22 = 0; i22 < event.tags.length; i22++) {
      let tag = event.tags[i22];
      if (!Array.isArray(tag))
        return false;
      for (let j = 0; j < tag.length; j++) {
        if (typeof tag[j] !== "string")
          return false;
      }
    }
    return true;
  }
  var JS2 = class {
    generateSecretKey() {
      return schnorr.utils.randomSecretKey();
    }
    getPublicKey(secretKey) {
      return bytesToHex(schnorr.getPublicKey(secretKey));
    }
    finalizeEvent(t, secretKey) {
      const event = t;
      event.pubkey = bytesToHex(schnorr.getPublicKey(secretKey));
      event.id = getEventHash2(event);
      event.sig = bytesToHex(schnorr.sign(hexToBytes(getEventHash2(event)), secretKey));
      event[verifiedSymbol2] = true;
      return event;
    }
    verifyEvent(event) {
      if (typeof event[verifiedSymbol2] === "boolean")
        return event[verifiedSymbol2];
      try {
        const hash2 = getEventHash2(event);
        if (hash2 !== event.id) {
          event[verifiedSymbol2] = false;
          return false;
        }
        const valid = schnorr.verify(hexToBytes(event.sig), hexToBytes(hash2), hexToBytes(event.pubkey));
        event[verifiedSymbol2] = valid;
        return valid;
      } catch (err) {
        event[verifiedSymbol2] = false;
        return false;
      }
    }
  };
  function serializeEvent2(evt) {
    if (!validateEvent2(evt))
      throw new Error("can't serialize event with wrong or missing properties");
    return JSON.stringify([0, evt.pubkey, evt.created_at, evt.kind, evt.tags, evt.content]);
  }
  function getEventHash2(event) {
    let eventHash = sha256(utf8Encoder2.encode(serializeEvent2(event)));
    return bytesToHex(eventHash);
  }
  var i2 = new JS2();
  var generateSecretKey2 = i2.generateSecretKey;
  var getPublicKey2 = i2.getPublicKey;
  var finalizeEvent2 = i2.finalizeEvent;
  var verifyEvent2 = i2.verifyEvent;
  var ClientAuth = 22242;
  function matchFilter(filter, event) {
    if (filter.ids && filter.ids.indexOf(event.id) === -1) {
      return false;
    }
    if (filter.kinds && filter.kinds.indexOf(event.kind) === -1) {
      return false;
    }
    if (filter.authors && filter.authors.indexOf(event.pubkey) === -1) {
      return false;
    }
    for (let f in filter) {
      if (f[0] === "#") {
        let tagName = f.slice(1);
        let values = filter[`#${tagName}`];
        if (values && !event.tags.find(([t, v]) => t === f.slice(1) && values.indexOf(v) !== -1))
          return false;
      }
    }
    if (filter.since && event.created_at < filter.since)
      return false;
    if (filter.until && event.created_at > filter.until)
      return false;
    return true;
  }
  function matchFilters(filters, event) {
    for (let i22 = 0; i22 < filters.length; i22++) {
      if (matchFilter(filters[i22], event)) {
        return true;
      }
    }
    return false;
  }
  function getHex64(json, field) {
    let len = field.length + 3;
    let idx3 = json.indexOf(`"${field}":`) + len;
    let s = json.slice(idx3).indexOf(`"`) + idx3 + 1;
    return json.slice(s, s + 64);
  }
  function getSubscriptionId(json) {
    let idx3 = json.slice(0, 22).indexOf(`"EVENT"`);
    if (idx3 === -1)
      return null;
    let pstart = json.slice(idx3 + 7 + 1).indexOf(`"`);
    if (pstart === -1)
      return null;
    let start = idx3 + 7 + 1 + pstart;
    let pend = json.slice(start + 1, 80).indexOf(`"`);
    if (pend === -1)
      return null;
    let end = start + 1 + pend;
    return json.slice(start + 1, end);
  }
  function makeAuthEvent(relayURL, challenge2) {
    return {
      kind: ClientAuth,
      created_at: Math.floor(Date.now() / 1e3),
      tags: [
        ["relay", relayURL],
        ["challenge", challenge2]
      ],
      content: ""
    };
  }
  var SendingOnClosedConnection = class extends Error {
    constructor(message, relay) {
      super(`Tried to send message '${message} on a closed connection to ${relay}.`);
      this.name = "SendingOnClosedConnection";
    }
  };
  var AbstractRelay = class {
    url;
    _connected = false;
    onclose = null;
    onnotice = (msg) => console.debug(`NOTICE from ${this.url}: ${msg}`);
    onauth;
    baseEoseTimeout = 4400;
    publishTimeout = 4400;
    pingFrequency = 29e3;
    pingTimeout = 2e4;
    resubscribeBackoff = [1e4, 1e4, 1e4, 2e4, 2e4, 3e4, 6e4];
    openSubs = /* @__PURE__ */ new Map();
    enablePing;
    enableReconnect;
    idleTimeout = 0;
    idleSince = Date.now();
    ongoingOperations = 0;
    reconnectTimeoutHandle;
    pingIntervalHandle;
    reconnectAttempts = 0;
    skipReconnection = false;
    idleTimeoutHandle;
    connectionPromise;
    openCountRequests = /* @__PURE__ */ new Map();
    openEventPublishes = /* @__PURE__ */ new Map();
    ws;
    challenge;
    authPromise;
    serial = 0;
    verifyEvent;
    _WebSocket;
    constructor(url, opts) {
      this.url = normalizeURL(url);
      this.verifyEvent = opts.verifyEvent;
      this._WebSocket = opts.websocketImplementation || WebSocket;
      this.enablePing = opts.enablePing;
      this.enableReconnect = opts.enableReconnect || false;
      if (opts.idleTimeout)
        this.idleTimeout = opts.idleTimeout;
    }
    static async connect(url, opts) {
      const relay = new AbstractRelay(url, opts);
      await relay.connect(opts);
      return relay;
    }
    closeAllSubscriptions(reason) {
      for (let [_, sub] of this.openSubs) {
        sub.close(reason);
      }
      this.openSubs.clear();
      for (let [_, ep] of this.openEventPublishes) {
        ep.reject(new Error(reason));
      }
      this.openEventPublishes.clear();
      for (let [_, cr] of this.openCountRequests) {
        cr.reject(new Error(reason));
      }
      this.openCountRequests.clear();
    }
    get connected() {
      return this._connected;
    }
    clearIdleTimeout() {
      if (this.idleTimeoutHandle) {
        clearTimeout(this.idleTimeoutHandle);
        this.idleTimeoutHandle = void 0;
      }
    }
    scheduleIdleClose() {
      this.clearIdleTimeout();
      if (this.idleTimeout > 0) {
        this.idleTimeoutHandle = setTimeout(() => {
          if (this.ongoingOperations === 0 && this.idleSince) {
            this.close();
          }
        }, this.idleTimeout);
      }
    }
    async reconnect() {
      const backoff = this.resubscribeBackoff[Math.min(this.reconnectAttempts, this.resubscribeBackoff.length - 1)];
      this.reconnectAttempts++;
      this.reconnectTimeoutHandle = setTimeout(async () => {
        try {
          await this.connect();
        } catch (err) {
        }
      }, backoff);
    }
    handleHardClose(reason) {
      if (this.ws) {
        this.ws.onopen = null;
        this.ws.onerror = null;
        this.ws.onclose = null;
      }
      if (this.pingIntervalHandle) {
        clearInterval(this.pingIntervalHandle);
        this.pingIntervalHandle = void 0;
      }
      this._connected = false;
      this.connectionPromise = void 0;
      this.idleSince = void 0;
      this.clearIdleTimeout();
      if (this.enableReconnect && !this.skipReconnection) {
        this.reconnect();
      } else {
        this.onclose?.();
        this.closeAllSubscriptions(reason);
      }
    }
    async connect(opts) {
      let connectionTimeoutHandle;
      if (this.connectionPromise)
        return this.connectionPromise;
      this.challenge = void 0;
      this.authPromise = void 0;
      this.skipReconnection = false;
      this.connectionPromise = new Promise((resolve, reject) => {
        if (opts?.timeout) {
          connectionTimeoutHandle = setTimeout(() => {
            reject("connection timed out");
            this.connectionPromise = void 0;
            if (this.reconnectAttempts === 0) {
              this.skipReconnection = true;
            }
            this.ws?.close?.();
            this.handleHardClose("relay connection timed out");
          }, opts.timeout);
        }
        if (opts?.abort) {
          opts.abort.onabort = reject;
        }
        try {
          this.ws = new this._WebSocket(this.url);
        } catch (err) {
          clearTimeout(connectionTimeoutHandle);
          reject(err);
          return;
        }
        this.ws.onopen = () => {
          if (this.reconnectTimeoutHandle) {
            clearTimeout(this.reconnectTimeoutHandle);
            this.reconnectTimeoutHandle = void 0;
          }
          clearTimeout(connectionTimeoutHandle);
          this._connected = true;
          const isReconnection = this.reconnectAttempts > 0;
          this.reconnectAttempts = 0;
          for (const sub of this.openSubs.values()) {
            sub.eosed = false;
            const since = isReconnection ? sub.lastEmitted : void 0;
            let originalSince;
            if (since !== void 0) {
              originalSince = sub.filters.map((filter) => filter.since);
              sub.filters = sub.filters.map((filter) => ({ ...filter }));
              const cursor = Math.min(Math.floor(Date.now() / 1e3), since);
              for (const filter of sub.filters) {
                filter.since = cursor;
              }
            }
            sub.fire();
            if (originalSince) {
              for (let i22 = 0; i22 < sub.filters.length; i22++) {
                const value = originalSince[i22];
                if (value === void 0) {
                  delete sub.filters[i22].since;
                } else {
                  sub.filters[i22].since = value;
                }
              }
            }
          }
          if (this.enablePing) {
            this.pingIntervalHandle = setInterval(() => this.pingpong(), this.pingFrequency);
          }
          resolve();
        };
        this.ws.onerror = () => {
          clearTimeout(connectionTimeoutHandle);
          reject("connection failed");
          this.connectionPromise = void 0;
          if (this.reconnectAttempts === 0) {
            this.skipReconnection = true;
          }
          this.ws?.close?.();
          this.handleHardClose("relay connection failed");
        };
        this.ws.onclose = (ev) => {
          clearTimeout(connectionTimeoutHandle);
          reject(ev.message || "websocket closed");
          this.handleHardClose("relay connection closed");
        };
        this.ws.onmessage = this._onmessage.bind(this);
      });
      return this.connectionPromise;
    }
    waitForPingPong() {
      return new Promise((resolve) => {
        ;
        this.ws.once("pong", () => resolve(true));
        this.ws.ping();
      });
    }
    waitForDummyReq() {
      return new Promise((resolve, reject) => {
        if (!this.connectionPromise)
          return reject(new Error(`no connection to ${this.url}, can't ping`));
        try {
          const sub = this.subscribe(
            [{ ids: ["aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"], limit: 1 }],
            {
              label: "<forced-ping>",
              oneose: () => {
                resolve(true);
                sub.close();
              },
              onclose() {
                resolve(true);
              },
              eoseTimeout: this.pingTimeout + 1e3
            }
          );
        } catch (err) {
          reject(err);
        }
      });
    }
    async pingpong() {
      if (this.ws?.readyState === 1) {
        const result = await Promise.any([
          this.ws && this.ws.ping && this.ws.once ? this.waitForPingPong() : this.waitForDummyReq(),
          new Promise((res) => setTimeout(() => res(false), this.pingTimeout))
        ]);
        if (!result) {
          if (this.ws?.readyState === this._WebSocket.OPEN) {
            this.ws?.close();
          }
        }
      }
    }
    async send(message) {
      if (!this.connectionPromise)
        throw new SendingOnClosedConnection(message, this.url);
      this.connectionPromise.then(() => {
        this.ws?.send(message);
      });
    }
    async auth(signAuthEvent) {
      const challenge2 = this.challenge;
      if (!challenge2)
        throw new Error("can't perform auth, no challenge was received");
      if (this.authPromise)
        return this.authPromise;
      const attempt = new Promise(async (resolve, reject) => {
        try {
          let evt = await signAuthEvent(makeAuthEvent(this.url, challenge2));
          let timeout = setTimeout(() => {
            let ep = this.openEventPublishes.get(evt.id);
            if (ep) {
              ep.reject(new Error("auth timed out"));
              this.openEventPublishes.delete(evt.id);
            }
          }, this.publishTimeout);
          this.openEventPublishes.set(evt.id, { resolve, reject, timeout });
          try {
            await this.send('["AUTH",' + JSON.stringify(evt) + "]");
          } catch (err) {
            clearTimeout(timeout);
            this.openEventPublishes.delete(evt.id);
            throw err;
          }
        } catch (err) {
          reject(err);
        }
      });
      attempt.catch(() => {
        if (this.authPromise === attempt)
          this.authPromise = void 0;
      });
      this.authPromise = attempt;
      return attempt;
    }
    async publish(event) {
      this.idleSince = void 0;
      this.clearIdleTimeout();
      this.ongoingOperations++;
      const ret = new Promise((resolve, reject) => {
        const timeout = setTimeout(() => {
          const ep = this.openEventPublishes.get(event.id);
          if (ep) {
            ep.reject(new Error("publish timed out"));
            this.openEventPublishes.delete(event.id);
          }
        }, this.publishTimeout);
        this.openEventPublishes.set(event.id, { resolve, reject, timeout });
      });
      try {
        await this.send('["EVENT",' + JSON.stringify(event) + "]");
      } catch (err) {
        const ep = this.openEventPublishes.get(event.id);
        if (ep) {
          ep.reject(err);
          this.openEventPublishes.delete(event.id);
        }
      }
      this.ongoingOperations--;
      if (this.ongoingOperations === 0) {
        this.idleSince = Date.now();
        this.scheduleIdleClose();
      }
      return ret;
    }
    async count(filters, params) {
      return (await this.countWithHLL(filters, params)).count;
    }
    async countWithHLL(filters, params) {
      this.serial++;
      const id = params?.id || "count:" + this.serial;
      const ret = new Promise((resolve, reject) => {
        this.openCountRequests.set(id, { resolve, reject });
      });
      try {
        await this.send('["COUNT","' + id + '",' + JSON.stringify(filters).substring(1));
      } catch (err) {
        const cr = this.openCountRequests.get(id);
        if (cr) {
          cr.reject(err);
          this.openCountRequests.delete(id);
        }
      }
      return ret;
    }
    subscribe(filters, params) {
      if (params.label !== "<forced-ping>") {
        this.idleSince = void 0;
        this.clearIdleTimeout();
        this.ongoingOperations++;
      }
      const sub = this.prepareSubscription(filters, params);
      sub.fire();
      if (params.abort) {
        params.abort.onabort = () => sub.close(String(params.abort.reason || "<aborted>"));
      }
      return sub;
    }
    prepareSubscription(filters, params) {
      this.serial++;
      const id = params.id || (params.label ? params.label + ":" : "sub:") + this.serial;
      const sub = new Subscription(this, id, filters, params);
      this.openSubs.set(id, sub);
      return sub;
    }
    close() {
      this.skipReconnection = true;
      if (this.reconnectTimeoutHandle) {
        clearTimeout(this.reconnectTimeoutHandle);
        this.reconnectTimeoutHandle = void 0;
      }
      if (this.pingIntervalHandle) {
        clearInterval(this.pingIntervalHandle);
        this.pingIntervalHandle = void 0;
      }
      this.closeAllSubscriptions("relay connection closed by us");
      this._connected = false;
      this.connectionPromise = void 0;
      this.idleSince = void 0;
      this.clearIdleTimeout();
      this.onclose?.();
      if (this.ws) {
        this.ws.onopen = null;
        this.ws.onerror = null;
        this.ws.onclose = null;
        if (this.ws.readyState !== this._WebSocket.CLOSING && this.ws.readyState !== this._WebSocket.CLOSED) {
          this.ws.close();
        }
      }
    }
    _onmessage(ev) {
      const json = ev.data;
      if (!json) {
        return;
      }
      const subid = getSubscriptionId(json);
      if (subid) {
        const so = this.openSubs.get(subid);
        if (!so) {
          return;
        }
        const id = getHex64(json, "id");
        const alreadyHave = so.alreadyHaveEvent?.(id);
        so.receivedEvent?.(this, id);
        if (alreadyHave) {
          return;
        }
      }
      try {
        let data = JSON.parse(json);
        switch (data[0]) {
          case "EVENT": {
            const so = this.openSubs.get(data[1]);
            const event = data[2];
            if (matchFilters(so.filters, event) && this.verifyEvent(event, this.url)) {
              if (!so.lastEmitted || so.lastEmitted < event.created_at)
                so.lastEmitted = event.created_at;
              so.onevent(event);
            } else {
              so.oninvalidevent?.(event);
            }
            return;
          }
          case "COUNT": {
            const id = data[1];
            const payload = data[2];
            const cr = this.openCountRequests.get(id);
            if (cr) {
              cr.resolve(payload);
              this.openCountRequests.delete(id);
            }
            return;
          }
          case "EOSE": {
            const so = this.openSubs.get(data[1]);
            if (!so)
              return;
            so.receivedEose();
            return;
          }
          case "OK": {
            const id = data[1];
            const ok = data[2];
            const reason = data[3];
            const ep = this.openEventPublishes.get(id);
            if (ep) {
              clearTimeout(ep.timeout);
              if (ok)
                ep.resolve(reason);
              else
                ep.reject(new Error(reason));
              this.openEventPublishes.delete(id);
            }
            return;
          }
          case "CLOSED": {
            const id = data[1];
            const so = this.openSubs.get(id);
            if (!so) {
              const cr = this.openCountRequests.get(id);
              if (cr) {
                cr.reject(new Error(data[2]));
                this.openCountRequests.delete(id);
              }
              return;
            }
            so.closed = true;
            so.close(data[2]);
            return;
          }
          case "NOTICE": {
            this.onnotice(data[1]);
            return;
          }
          case "AUTH": {
            this.challenge = data[1];
            if (this.onauth) {
              this.auth(this.onauth).catch((err) => {
                if (!(err instanceof SendingOnClosedConnection))
                  console.warn("automatic auth failed:", err);
              });
            }
            return;
          }
          default: {
            const so = this.openSubs.get(data[1]);
            so?.oncustom?.(data);
            return;
          }
        }
      } catch (err) {
        try {
          const [_, __, event] = JSON.parse(json);
          console.warn(`[nostr] relay ${this.url} error processing message:`, err, event);
        } catch (_) {
          console.warn(`[nostr] relay ${this.url} error processing message:`, err);
        }
        return;
      }
    }
  };
  var Subscription = class {
    relay;
    id;
    lastEmitted;
    closed = false;
    eosed = false;
    filters;
    alreadyHaveEvent;
    receivedEvent;
    onevent;
    oninvalidevent;
    oneose;
    onclose;
    oncustom;
    eoseTimeout;
    eoseTimeoutHandle;
    constructor(relay, id, filters, params) {
      if (filters.length === 0)
        throw new Error("subscription can't be created with zero filters");
      this.relay = relay;
      this.filters = filters;
      this.id = id;
      this.alreadyHaveEvent = params.alreadyHaveEvent;
      this.receivedEvent = params.receivedEvent;
      this.eoseTimeout = params.eoseTimeout || relay.baseEoseTimeout;
      this.oneose = params.oneose;
      this.onclose = params.onclose;
      this.oninvalidevent = params.oninvalidevent;
      this.onevent = params.onevent || ((event) => {
        console.warn(
          `onevent() callback not defined for subscription '${this.id}' in relay ${this.relay.url}. event received:`,
          event
        );
      });
    }
    fire() {
      this.relay.send('["REQ","' + this.id + '",' + JSON.stringify(this.filters).substring(1)).catch(() => {
        clearTimeout(this.eoseTimeoutHandle);
        this.close("relay connection closed");
      });
      this.eoseTimeoutHandle = setTimeout(this.receivedEose.bind(this), this.eoseTimeout);
    }
    receivedEose() {
      if (this.eosed)
        return;
      clearTimeout(this.eoseTimeoutHandle);
      this.eosed = true;
      this.oneose?.();
    }
    close(reason = "closed by caller") {
      if (!this.closed && this.relay.connected) {
        this.relay.send('["CLOSE",' + JSON.stringify(this.id) + "]").catch((err) => {
          if (!(err instanceof SendingOnClosedConnection))
            console.warn("sending CLOSE failed:", err);
        });
        this.closed = true;
      }
      this.relay.openSubs.delete(this.id);
      if (!this.id.startsWith("<forced-ping>")) {
        this.relay.ongoingOperations--;
        if (this.relay.ongoingOperations === 0) {
          this.relay.idleSince = Date.now();
          this.relay.scheduleIdleClose();
        }
      }
      this.onclose?.(reason);
    }
  };
  var M = 256;
  var HLL_HEX_LENGTH = M * 2;
  var utf8Encoder22 = new TextEncoder();
  function getCountManyFilter(target, directive) {
    switch (directive) {
      case "reactions":
        return { "#e": [target], kinds: [7] };
      case "reposts":
        return { "#e": [target], kinds: [6] };
      case "quotes":
        return { "#q": [target], kinds: [1, 1111] };
      case "replies":
        return { "#e": [target], kinds: [1] };
      case "comments":
        return { "#E": [target], kinds: [1111] };
      case "followers":
        return { "#p": [target], kinds: [3] };
    }
  }
  function newHll() {
    return new Uint8Array(M);
  }
  function hllDecode(hex2) {
    if (hex2.length !== HLL_HEX_LENGTH || !/^[0-9a-f]+$/.test(hex2))
      return void 0;
    const registers = new Uint8Array(M);
    for (let i22 = 0; i22 < M; i22++) {
      registers[i22] = parseInt(hex2.slice(i22 * 2, i22 * 2 + 2), 16);
    }
    return registers;
  }
  function hllEncode(registers) {
    if (registers.length !== M)
      throw new Error(`invalid number of registers ${registers.length}`);
    let hex2 = "";
    for (let i22 = 0; i22 < M; i22++) {
      hex2 += registers[i22].toString(16).padStart(2, "0");
    }
    return hex2;
  }
  function mergeHll(target, source) {
    if (target.length === 0)
      target = newHll();
    if (target.length !== M)
      throw new Error(`invalid number of registers ${target.length}`);
    if (source.length !== M)
      throw new Error(`invalid number of registers ${source.length}`);
    for (let i22 = 0; i22 < M; i22++) {
      if (source[i22] > target[i22])
        target[i22] = source[i22];
    }
    return target;
  }
  var AbstractSimplePool = class {
    relays = /* @__PURE__ */ new Map();
    seenOn = /* @__PURE__ */ new Map();
    trackRelays = false;
    verifyEvent;
    enablePing;
    enableReconnect;
    idleTimeout = 2e4;
    automaticallyAuth;
    onRelayConnectionFailure;
    onRelayConnectionSuccess;
    allowConnectingToRelay;
    maxWaitForConnection;
    _WebSocket;
    constructor(opts) {
      this.verifyEvent = opts.verifyEvent;
      this._WebSocket = opts.websocketImplementation;
      this.enablePing = opts.enablePing;
      this.enableReconnect = opts.enableReconnect || false;
      if (opts.idleTimeout)
        this.idleTimeout = opts.idleTimeout;
      this.automaticallyAuth = opts.automaticallyAuth;
      this.onRelayConnectionFailure = opts.onRelayConnectionFailure;
      this.onRelayConnectionSuccess = opts.onRelayConnectionSuccess;
      this.allowConnectingToRelay = opts.allowConnectingToRelay;
      this.maxWaitForConnection = opts.maxWaitForConnection || 3e3;
    }
    async ensureRelay(url, params) {
      url = normalizeURL(url);
      let relay = this.relays.get(url);
      if (!relay) {
        relay = new AbstractRelay(url, {
          verifyEvent: this.verifyEvent,
          websocketImplementation: this._WebSocket,
          enablePing: this.enablePing,
          enableReconnect: this.enableReconnect,
          idleTimeout: this.idleTimeout
        });
        relay.onclose = () => {
          this.relays.delete(url);
        };
        this.relays.set(url, relay);
      }
      if (this.automaticallyAuth) {
        const authSignerFn = this.automaticallyAuth(url);
        if (authSignerFn) {
          relay.onauth = authSignerFn;
        }
      }
      try {
        await relay.connect({
          timeout: params?.connectionTimeout,
          abort: params?.abort
        });
      } catch (err) {
        this.relays.delete(url);
        throw err;
      }
      return relay;
    }
    close(relays) {
      relays.map(normalizeURL).forEach((url) => {
        this.relays.get(url)?.close();
        this.relays.delete(url);
      });
    }
    subscribe(relays, filter, params) {
      const request = [];
      const uniqUrls = [];
      for (let i22 = 0; i22 < relays.length; i22++) {
        const url = normalizeURL(relays[i22]);
        if (!request.find((r) => r.url === url)) {
          if (uniqUrls.indexOf(url) === -1) {
            uniqUrls.push(url);
            request.push({ url, filter });
          }
        }
      }
      return this.subscribeMap(request, params);
    }
    subscribeMany(relays, filter, params) {
      return this.subscribe(relays, filter, params);
    }
    subscribeMap(requests, params) {
      const grouped = /* @__PURE__ */ new Map();
      for (const req of requests) {
        const { url, filter } = req;
        if (!grouped.has(url))
          grouped.set(url, []);
        grouped.get(url).push(filter);
      }
      const groupedRequests = Array.from(grouped.entries()).map(([url, filters]) => ({ url, filters }));
      if (this.trackRelays) {
        params.receivedEvent = (relay, id) => {
          let set = this.seenOn.get(id);
          if (!set) {
            set = /* @__PURE__ */ new Set();
            this.seenOn.set(id, set);
          }
          set.add(relay);
        };
      }
      const _knownIds = /* @__PURE__ */ new Set();
      const subs = [];
      const eosesReceived = [];
      let handleEose = (i22) => {
        if (eosesReceived[i22])
          return;
        eosesReceived[i22] = true;
        if (eosesReceived.filter((a) => a).length === groupedRequests.length) {
          params.oneose?.();
          handleEose = () => {
          };
        }
      };
      const closesReceived = [];
      let handleClose = (i22, url, reason) => {
        if (closesReceived[i22])
          return;
        handleEose(i22);
        closesReceived[i22] = { url, reason };
        if (closesReceived.filter((a) => a).length === groupedRequests.length) {
          params.onclose?.(closesReceived);
          handleClose = () => {
          };
        }
      };
      const localAlreadyHaveEventHandler = (id) => {
        if (params.alreadyHaveEvent?.(id)) {
          return true;
        }
        return _knownIds.has(id);
      };
      const localOneventHandler = function(event) {
        _knownIds.add(event.id);
        params.onevent?.call(this, event);
      };
      const allOpened = Promise.all(
        groupedRequests.map(async ({ url, filters }, i22) => {
          if (this.allowConnectingToRelay?.(url, ["read", filters]) === false) {
            handleClose(i22, url, "connection skipped by allowConnectingToRelay");
            return;
          }
          let relay;
          try {
            relay = await this.ensureRelay(url, {
              connectionTimeout: this.maxWaitForConnection < (params.maxWait || 0) ? Math.max(params.maxWait * 0.8, params.maxWait - 1e3) : this.maxWaitForConnection,
              abort: params.abort
            });
          } catch (err) {
            this.onRelayConnectionFailure?.(url);
            handleClose(i22, url, err?.message || String(err));
            return;
          }
          this.onRelayConnectionSuccess?.(url);
          let subscription = relay.subscribe(filters, {
            ...params,
            oneose: () => handleEose(i22),
            onclose: (reason) => {
              if (reason.startsWith("auth-required: ") && params.onauth) {
                relay.auth(params.onauth).then(() => {
                  relay.subscribe(filters, {
                    ...params,
                    oneose: () => handleEose(i22),
                    onclose: (reason2) => {
                      handleClose(i22, url, reason2);
                    },
                    onevent: params.onevent && localOneventHandler,
                    alreadyHaveEvent: localAlreadyHaveEventHandler,
                    eoseTimeout: params.maxWait,
                    abort: params.abort
                  });
                }).catch((err) => {
                  handleClose(i22, url, `auth was required and attempted, but failed with: ${err}`);
                });
              } else {
                handleClose(i22, url, reason);
              }
            },
            onevent: params.onevent && localOneventHandler,
            alreadyHaveEvent: localAlreadyHaveEventHandler,
            eoseTimeout: params.maxWait,
            abort: params.abort
          });
          subs.push(subscription);
        })
      );
      return {
        async close(reason) {
          await allOpened;
          subs.forEach((sub) => {
            sub.close(reason);
          });
        }
      };
    }
    subscribeEose(relays, filter, params) {
      let subcloser;
      subcloser = this.subscribe(relays, filter, {
        ...params,
        oneose() {
          const reason = "closed automatically on eose";
          if (subcloser)
            subcloser.close(reason);
          else
            params.onclose?.(relays.map((url) => ({ url, reason })));
        }
      });
      return subcloser;
    }
    subscribeManyEose(relays, filter, params) {
      return this.subscribeEose(relays, filter, params);
    }
    async querySync(relays, filter, params) {
      return new Promise(async (resolve) => {
        const events = [];
        this.subscribeEose(relays, filter, {
          ...params,
          onevent(event) {
            events.push(event);
          },
          onclose(_) {
            resolve(events);
          }
        });
      });
    }
    async get(relays, filter, params) {
      filter.limit = 1;
      const events = await this.querySync(relays, filter, params);
      events.sort((a, b) => b.created_at - a.created_at);
      return events[0] || null;
    }
    async countMany(relays, target, directive, params) {
      const filter = getCountManyFilter(target, directive);
      const urls2 = [];
      for (let i22 = 0; i22 < relays.length; i22++) {
        const url = normalizeURL(relays[i22]);
        if (urls2.indexOf(url) === -1)
          urls2.push(url);
      }
      const responses = await Promise.all(
        urls2.map(async (url) => {
          if (this.allowConnectingToRelay?.(url, ["read", [filter]]) === false)
            return null;
          let relay;
          try {
            relay = await this.ensureRelay(url, {
              connectionTimeout: this.maxWaitForConnection < (params?.maxWait || 0) ? Math.max(params.maxWait * 0.8, params.maxWait - 1e3) : this.maxWaitForConnection,
              abort: params?.abort
            });
          } catch (err) {
            this.onRelayConnectionFailure?.(url);
            return null;
          }
          this.onRelayConnectionSuccess?.(url);
          return relay.countWithHLL([filter], { id: params?.id }).catch(() => null);
        })
      );
      let count = 0;
      let hll;
      for (const response of responses) {
        if (!response)
          continue;
        if (response.count > count)
          count = response.count;
        if (!response.hll || response.hll.length !== 512)
          continue;
        const registers = hllDecode(response.hll);
        if (!registers)
          continue;
        hll = mergeHll(hll || new Uint8Array(0), registers);
      }
      return hll ? { count, hll: hllEncode(hll) } : { count };
    }
    publish(relays, event, params) {
      return relays.map(normalizeURL).map(async (url, i22, arr) => {
        if (arr.indexOf(url) !== i22) {
          return Promise.reject("duplicate url");
        }
        if (this.allowConnectingToRelay?.(url, ["write", event]) === false) {
          return Promise.reject("connection skipped by allowConnectingToRelay");
        }
        let r;
        try {
          r = await this.ensureRelay(url, {
            connectionTimeout: this.maxWaitForConnection < (params?.maxWait || 0) ? Math.max(params.maxWait * 0.8, params.maxWait - 1e3) : this.maxWaitForConnection,
            abort: params?.abort
          });
        } catch (err) {
          this.onRelayConnectionFailure?.(url);
          return Promise.reject("connection failure: " + String(err));
        }
        return r.publish(event).catch(async (err) => {
          if (err instanceof Error && err.message.startsWith("auth-required: ") && params?.onauth) {
            await r.auth(params.onauth);
            return r.publish(event);
          }
          throw err;
        }).then((reason) => {
          if (this.trackRelays) {
            let set = this.seenOn.get(event.id);
            if (!set) {
              set = /* @__PURE__ */ new Set();
              this.seenOn.set(event.id, set);
            }
            set.add(r);
          }
          return reason;
        });
      });
    }
    listConnectionStatus() {
      const map = /* @__PURE__ */ new Map();
      this.relays.forEach((relay, url) => map.set(url, relay.connected));
      return map;
    }
    destroy() {
      this.relays.forEach((conn) => conn.close());
      this.relays = /* @__PURE__ */ new Map();
    }
    pruneIdleRelays(idleThresholdMs = 1e4) {
      const prunedUrls = [];
      for (const [url, relay] of this.relays) {
        if (relay.idleSince && Date.now() - relay.idleSince >= idleThresholdMs) {
          this.relays.delete(url);
          prunedUrls.push(url);
          relay.close();
        }
      }
      return prunedUrls;
    }
  };
  var _WebSocket;
  try {
    _WebSocket = WebSocket;
  } catch {
  }
  var SimplePool = class extends AbstractSimplePool {
    constructor(options) {
      super({ verifyEvent: verifyEvent2, websocketImplementation: _WebSocket, maxWaitForConnection: 3e3, ...options });
    }
  };

  // node_modules/@noble/ciphers/utils.js
  function isBytes2(a) {
    return a instanceof Uint8Array || ArrayBuffer.isView(a) && a.constructor.name === "Uint8Array";
  }
  function abool2(b) {
    if (typeof b !== "boolean")
      throw new Error(`boolean expected, not ${b}`);
  }
  function anumber2(n) {
    if (!Number.isSafeInteger(n) || n < 0)
      throw new Error("positive integer expected, got " + n);
  }
  function abytes2(value, length, title = "") {
    const bytes = isBytes2(value);
    const len = value?.length;
    const needsLen = length !== void 0;
    if (!bytes || needsLen && len !== length) {
      const prefix = title && `"${title}" `;
      const ofLen = needsLen ? ` of length ${length}` : "";
      const got = bytes ? `length=${len}` : `type=${typeof value}`;
      throw new Error(prefix + "expected Uint8Array" + ofLen + ", got " + got);
    }
    return value;
  }
  function aexists2(instance, checkFinished = true) {
    if (instance.destroyed)
      throw new Error("Hash instance has been destroyed");
    if (checkFinished && instance.finished)
      throw new Error("Hash#digest() has already been called");
  }
  function aoutput2(out, instance) {
    abytes2(out, void 0, "output");
    const min = instance.outputLen;
    if (out.length < min) {
      throw new Error("digestInto() expects output buffer of length at least " + min);
    }
  }
  function u32(arr) {
    return new Uint32Array(arr.buffer, arr.byteOffset, Math.floor(arr.byteLength / 4));
  }
  function clean2(...arrays) {
    for (let i4 = 0; i4 < arrays.length; i4++) {
      arrays[i4].fill(0);
    }
  }
  function createView2(arr) {
    return new DataView(arr.buffer, arr.byteOffset, arr.byteLength);
  }
  var isLE = /* @__PURE__ */ (() => new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68)();
  function checkOpts2(defaults, opts) {
    if (opts == null || typeof opts !== "object")
      throw new Error("options must be defined");
    const merged = Object.assign(defaults, opts);
    return merged;
  }
  function equalBytes(a, b) {
    if (a.length !== b.length)
      return false;
    let diff = 0;
    for (let i4 = 0; i4 < a.length; i4++)
      diff |= a[i4] ^ b[i4];
    return diff === 0;
  }
  var wrapCipher = /* @__NO_SIDE_EFFECTS__ */ (params, constructor) => {
    function wrappedCipher(key, ...args) {
      abytes2(key, void 0, "key");
      if (!isLE)
        throw new Error("Non little-endian hardware is not yet supported");
      if (params.nonceLength !== void 0) {
        const nonce = args[0];
        abytes2(nonce, params.varSizeNonce ? void 0 : params.nonceLength, "nonce");
      }
      const tagl = params.tagLength;
      if (tagl && args[1] !== void 0)
        abytes2(args[1], void 0, "AAD");
      const cipher = constructor(key, ...args);
      const checkOutput = (fnLength, output) => {
        if (output !== void 0) {
          if (fnLength !== 2)
            throw new Error("cipher output not supported");
          abytes2(output, void 0, "output");
        }
      };
      let called = false;
      const wrCipher = {
        encrypt(data, output) {
          if (called)
            throw new Error("cannot encrypt() twice with same key + nonce");
          called = true;
          abytes2(data);
          checkOutput(cipher.encrypt.length, output);
          return cipher.encrypt(data, output);
        },
        decrypt(data, output) {
          abytes2(data);
          if (tagl && data.length < tagl)
            throw new Error('"ciphertext" expected length bigger than tagLength=' + tagl);
          checkOutput(cipher.decrypt.length, output);
          return cipher.decrypt(data, output);
        }
      };
      return wrCipher;
    }
    Object.assign(wrappedCipher, params);
    return wrappedCipher;
  };
  function getOutput(expectedLength, out, onlyAligned = true) {
    if (out === void 0)
      return new Uint8Array(expectedLength);
    if (out.length !== expectedLength)
      throw new Error('"output" expected Uint8Array of length ' + expectedLength + ", got: " + out.length);
    if (onlyAligned && !isAligned32(out))
      throw new Error("invalid output, must be aligned");
    return out;
  }
  function u64Lengths(dataLength, aadLength, isLE2) {
    abool2(isLE2);
    const num2 = new Uint8Array(16);
    const view = createView2(num2);
    view.setBigUint64(0, BigInt(aadLength), isLE2);
    view.setBigUint64(8, BigInt(dataLength), isLE2);
    return num2;
  }
  function isAligned32(bytes) {
    return bytes.byteOffset % 4 === 0;
  }
  function copyBytes2(bytes) {
    return Uint8Array.from(bytes);
  }

  // node_modules/@noble/ciphers/_arx.js
  var encodeStr = (str) => Uint8Array.from(str.split(""), (c) => c.charCodeAt(0));
  var sigma16 = encodeStr("expand 16-byte k");
  var sigma32 = encodeStr("expand 32-byte k");
  var sigma16_32 = u32(sigma16);
  var sigma32_32 = u32(sigma32);
  function rotl2(a, b) {
    return a << b | a >>> 32 - b;
  }
  function isAligned322(b) {
    return b.byteOffset % 4 === 0;
  }
  var BLOCK_LEN = 64;
  var BLOCK_LEN32 = 16;
  var MAX_COUNTER = 2 ** 32 - 1;
  var U32_EMPTY = Uint32Array.of();
  function runCipher(core, sigma, key, nonce, data, output, counter, rounds) {
    const len = data.length;
    const block = new Uint8Array(BLOCK_LEN);
    const b32 = u32(block);
    const isAligned = isAligned322(data) && isAligned322(output);
    const d32 = isAligned ? u32(data) : U32_EMPTY;
    const o32 = isAligned ? u32(output) : U32_EMPTY;
    for (let pos = 0; pos < len; counter++) {
      core(sigma, key, nonce, b32, counter, rounds);
      if (counter >= MAX_COUNTER)
        throw new Error("arx: counter overflow");
      const take = Math.min(BLOCK_LEN, len - pos);
      if (isAligned && take === BLOCK_LEN) {
        const pos32 = pos / 4;
        if (pos % 4 !== 0)
          throw new Error("arx: invalid block position");
        for (let j = 0, posj; j < BLOCK_LEN32; j++) {
          posj = pos32 + j;
          o32[posj] = d32[posj] ^ b32[j];
        }
        pos += BLOCK_LEN;
        continue;
      }
      for (let j = 0, posj; j < take; j++) {
        posj = pos + j;
        output[posj] = data[posj] ^ block[j];
      }
      pos += take;
    }
  }
  function createCipher(core, opts) {
    const { allowShortKeys, extendNonceFn, counterLength, counterRight, rounds } = checkOpts2({ allowShortKeys: false, counterLength: 8, counterRight: false, rounds: 20 }, opts);
    if (typeof core !== "function")
      throw new Error("core must be a function");
    anumber2(counterLength);
    anumber2(rounds);
    abool2(counterRight);
    abool2(allowShortKeys);
    return (key, nonce, data, output, counter = 0) => {
      abytes2(key, void 0, "key");
      abytes2(nonce, void 0, "nonce");
      abytes2(data, void 0, "data");
      const len = data.length;
      if (output === void 0)
        output = new Uint8Array(len);
      abytes2(output, void 0, "output");
      anumber2(counter);
      if (counter < 0 || counter >= MAX_COUNTER)
        throw new Error("arx: counter overflow");
      if (output.length < len)
        throw new Error(`arx: output (${output.length}) is shorter than data (${len})`);
      const toClean = [];
      let l = key.length;
      let k;
      let sigma;
      if (l === 32) {
        toClean.push(k = copyBytes2(key));
        sigma = sigma32_32;
      } else if (l === 16 && allowShortKeys) {
        k = new Uint8Array(32);
        k.set(key);
        k.set(key, 16);
        sigma = sigma16_32;
        toClean.push(k);
      } else {
        abytes2(key, 32, "arx key");
        throw new Error("invalid key size");
      }
      if (!isAligned322(nonce))
        toClean.push(nonce = copyBytes2(nonce));
      const k32 = u32(k);
      if (extendNonceFn) {
        if (nonce.length !== 24)
          throw new Error(`arx: extended nonce must be 24 bytes`);
        extendNonceFn(sigma, k32, u32(nonce.subarray(0, 16)), k32);
        nonce = nonce.subarray(16);
      }
      const nonceNcLen = 16 - counterLength;
      if (nonceNcLen !== nonce.length)
        throw new Error(`arx: nonce must be ${nonceNcLen} or 16 bytes`);
      if (nonceNcLen !== 12) {
        const nc = new Uint8Array(12);
        nc.set(nonce, counterRight ? 0 : 12 - nonce.length);
        nonce = nc;
        toClean.push(nonce);
      }
      const n32 = u32(nonce);
      runCipher(core, sigma, k32, n32, data, output, counter, rounds);
      clean2(...toClean);
      return output;
    };
  }

  // node_modules/@noble/ciphers/_poly1305.js
  function u8to16(a, i4) {
    return a[i4++] & 255 | (a[i4++] & 255) << 8;
  }
  var Poly1305 = class {
    blockLen = 16;
    outputLen = 16;
    buffer = new Uint8Array(16);
    r = new Uint16Array(10);
    // Allocating 1 array with .subarray() here is slower than 3
    h = new Uint16Array(10);
    pad = new Uint16Array(8);
    pos = 0;
    finished = false;
    // Can be speed-up using BigUint64Array, at the cost of complexity
    constructor(key) {
      key = copyBytes2(abytes2(key, 32, "key"));
      const t0 = u8to16(key, 0);
      const t1 = u8to16(key, 2);
      const t2 = u8to16(key, 4);
      const t3 = u8to16(key, 6);
      const t4 = u8to16(key, 8);
      const t5 = u8to16(key, 10);
      const t6 = u8to16(key, 12);
      const t7 = u8to16(key, 14);
      this.r[0] = t0 & 8191;
      this.r[1] = (t0 >>> 13 | t1 << 3) & 8191;
      this.r[2] = (t1 >>> 10 | t2 << 6) & 7939;
      this.r[3] = (t2 >>> 7 | t3 << 9) & 8191;
      this.r[4] = (t3 >>> 4 | t4 << 12) & 255;
      this.r[5] = t4 >>> 1 & 8190;
      this.r[6] = (t4 >>> 14 | t5 << 2) & 8191;
      this.r[7] = (t5 >>> 11 | t6 << 5) & 8065;
      this.r[8] = (t6 >>> 8 | t7 << 8) & 8191;
      this.r[9] = t7 >>> 5 & 127;
      for (let i4 = 0; i4 < 8; i4++)
        this.pad[i4] = u8to16(key, 16 + 2 * i4);
    }
    process(data, offset, isLast = false) {
      const hibit = isLast ? 0 : 1 << 11;
      const { h, r } = this;
      const r0 = r[0];
      const r1 = r[1];
      const r2 = r[2];
      const r3 = r[3];
      const r4 = r[4];
      const r5 = r[5];
      const r6 = r[6];
      const r7 = r[7];
      const r8 = r[8];
      const r9 = r[9];
      const t0 = u8to16(data, offset + 0);
      const t1 = u8to16(data, offset + 2);
      const t2 = u8to16(data, offset + 4);
      const t3 = u8to16(data, offset + 6);
      const t4 = u8to16(data, offset + 8);
      const t5 = u8to16(data, offset + 10);
      const t6 = u8to16(data, offset + 12);
      const t7 = u8to16(data, offset + 14);
      let h0 = h[0] + (t0 & 8191);
      let h1 = h[1] + ((t0 >>> 13 | t1 << 3) & 8191);
      let h2 = h[2] + ((t1 >>> 10 | t2 << 6) & 8191);
      let h3 = h[3] + ((t2 >>> 7 | t3 << 9) & 8191);
      let h4 = h[4] + ((t3 >>> 4 | t4 << 12) & 8191);
      let h5 = h[5] + (t4 >>> 1 & 8191);
      let h6 = h[6] + ((t4 >>> 14 | t5 << 2) & 8191);
      let h7 = h[7] + ((t5 >>> 11 | t6 << 5) & 8191);
      let h8 = h[8] + ((t6 >>> 8 | t7 << 8) & 8191);
      let h9 = h[9] + (t7 >>> 5 | hibit);
      let c = 0;
      let d0 = c + h0 * r0 + h1 * (5 * r9) + h2 * (5 * r8) + h3 * (5 * r7) + h4 * (5 * r6);
      c = d0 >>> 13;
      d0 &= 8191;
      d0 += h5 * (5 * r5) + h6 * (5 * r4) + h7 * (5 * r3) + h8 * (5 * r2) + h9 * (5 * r1);
      c += d0 >>> 13;
      d0 &= 8191;
      let d1 = c + h0 * r1 + h1 * r0 + h2 * (5 * r9) + h3 * (5 * r8) + h4 * (5 * r7);
      c = d1 >>> 13;
      d1 &= 8191;
      d1 += h5 * (5 * r6) + h6 * (5 * r5) + h7 * (5 * r4) + h8 * (5 * r3) + h9 * (5 * r2);
      c += d1 >>> 13;
      d1 &= 8191;
      let d2 = c + h0 * r2 + h1 * r1 + h2 * r0 + h3 * (5 * r9) + h4 * (5 * r8);
      c = d2 >>> 13;
      d2 &= 8191;
      d2 += h5 * (5 * r7) + h6 * (5 * r6) + h7 * (5 * r5) + h8 * (5 * r4) + h9 * (5 * r3);
      c += d2 >>> 13;
      d2 &= 8191;
      let d3 = c + h0 * r3 + h1 * r2 + h2 * r1 + h3 * r0 + h4 * (5 * r9);
      c = d3 >>> 13;
      d3 &= 8191;
      d3 += h5 * (5 * r8) + h6 * (5 * r7) + h7 * (5 * r6) + h8 * (5 * r5) + h9 * (5 * r4);
      c += d3 >>> 13;
      d3 &= 8191;
      let d4 = c + h0 * r4 + h1 * r3 + h2 * r2 + h3 * r1 + h4 * r0;
      c = d4 >>> 13;
      d4 &= 8191;
      d4 += h5 * (5 * r9) + h6 * (5 * r8) + h7 * (5 * r7) + h8 * (5 * r6) + h9 * (5 * r5);
      c += d4 >>> 13;
      d4 &= 8191;
      let d5 = c + h0 * r5 + h1 * r4 + h2 * r3 + h3 * r2 + h4 * r1;
      c = d5 >>> 13;
      d5 &= 8191;
      d5 += h5 * r0 + h6 * (5 * r9) + h7 * (5 * r8) + h8 * (5 * r7) + h9 * (5 * r6);
      c += d5 >>> 13;
      d5 &= 8191;
      let d6 = c + h0 * r6 + h1 * r5 + h2 * r4 + h3 * r3 + h4 * r2;
      c = d6 >>> 13;
      d6 &= 8191;
      d6 += h5 * r1 + h6 * r0 + h7 * (5 * r9) + h8 * (5 * r8) + h9 * (5 * r7);
      c += d6 >>> 13;
      d6 &= 8191;
      let d7 = c + h0 * r7 + h1 * r6 + h2 * r5 + h3 * r4 + h4 * r3;
      c = d7 >>> 13;
      d7 &= 8191;
      d7 += h5 * r2 + h6 * r1 + h7 * r0 + h8 * (5 * r9) + h9 * (5 * r8);
      c += d7 >>> 13;
      d7 &= 8191;
      let d8 = c + h0 * r8 + h1 * r7 + h2 * r6 + h3 * r5 + h4 * r4;
      c = d8 >>> 13;
      d8 &= 8191;
      d8 += h5 * r3 + h6 * r2 + h7 * r1 + h8 * r0 + h9 * (5 * r9);
      c += d8 >>> 13;
      d8 &= 8191;
      let d9 = c + h0 * r9 + h1 * r8 + h2 * r7 + h3 * r6 + h4 * r5;
      c = d9 >>> 13;
      d9 &= 8191;
      d9 += h5 * r4 + h6 * r3 + h7 * r2 + h8 * r1 + h9 * r0;
      c += d9 >>> 13;
      d9 &= 8191;
      c = (c << 2) + c | 0;
      c = c + d0 | 0;
      d0 = c & 8191;
      c = c >>> 13;
      d1 += c;
      h[0] = d0;
      h[1] = d1;
      h[2] = d2;
      h[3] = d3;
      h[4] = d4;
      h[5] = d5;
      h[6] = d6;
      h[7] = d7;
      h[8] = d8;
      h[9] = d9;
    }
    finalize() {
      const { h, pad: pad3 } = this;
      const g = new Uint16Array(10);
      let c = h[1] >>> 13;
      h[1] &= 8191;
      for (let i4 = 2; i4 < 10; i4++) {
        h[i4] += c;
        c = h[i4] >>> 13;
        h[i4] &= 8191;
      }
      h[0] += c * 5;
      c = h[0] >>> 13;
      h[0] &= 8191;
      h[1] += c;
      c = h[1] >>> 13;
      h[1] &= 8191;
      h[2] += c;
      g[0] = h[0] + 5;
      c = g[0] >>> 13;
      g[0] &= 8191;
      for (let i4 = 1; i4 < 10; i4++) {
        g[i4] = h[i4] + c;
        c = g[i4] >>> 13;
        g[i4] &= 8191;
      }
      g[9] -= 1 << 13;
      let mask = (c ^ 1) - 1;
      for (let i4 = 0; i4 < 10; i4++)
        g[i4] &= mask;
      mask = ~mask;
      for (let i4 = 0; i4 < 10; i4++)
        h[i4] = h[i4] & mask | g[i4];
      h[0] = (h[0] | h[1] << 13) & 65535;
      h[1] = (h[1] >>> 3 | h[2] << 10) & 65535;
      h[2] = (h[2] >>> 6 | h[3] << 7) & 65535;
      h[3] = (h[3] >>> 9 | h[4] << 4) & 65535;
      h[4] = (h[4] >>> 12 | h[5] << 1 | h[6] << 14) & 65535;
      h[5] = (h[6] >>> 2 | h[7] << 11) & 65535;
      h[6] = (h[7] >>> 5 | h[8] << 8) & 65535;
      h[7] = (h[8] >>> 8 | h[9] << 5) & 65535;
      let f = h[0] + pad3[0];
      h[0] = f & 65535;
      for (let i4 = 1; i4 < 8; i4++) {
        f = (h[i4] + pad3[i4] | 0) + (f >>> 16) | 0;
        h[i4] = f & 65535;
      }
      clean2(g);
    }
    update(data) {
      aexists2(this);
      abytes2(data);
      data = copyBytes2(data);
      const { buffer, blockLen } = this;
      const len = data.length;
      for (let pos = 0; pos < len; ) {
        const take = Math.min(blockLen - this.pos, len - pos);
        if (take === blockLen) {
          for (; blockLen <= len - pos; pos += blockLen)
            this.process(data, pos);
          continue;
        }
        buffer.set(data.subarray(pos, pos + take), this.pos);
        this.pos += take;
        pos += take;
        if (this.pos === blockLen) {
          this.process(buffer, 0, false);
          this.pos = 0;
        }
      }
      return this;
    }
    destroy() {
      clean2(this.h, this.r, this.buffer, this.pad);
    }
    digestInto(out) {
      aexists2(this);
      aoutput2(out, this);
      this.finished = true;
      const { buffer, h } = this;
      let { pos } = this;
      if (pos) {
        buffer[pos++] = 1;
        for (; pos < 16; pos++)
          buffer[pos] = 0;
        this.process(buffer, 0, true);
      }
      this.finalize();
      let opos = 0;
      for (let i4 = 0; i4 < 8; i4++) {
        out[opos++] = h[i4] >>> 0;
        out[opos++] = h[i4] >>> 8;
      }
      return out;
    }
    digest() {
      const { buffer, outputLen } = this;
      this.digestInto(buffer);
      const res = buffer.slice(0, outputLen);
      this.destroy();
      return res;
    }
  };
  function wrapConstructorWithKey(hashCons) {
    const hashC = (msg, key) => hashCons(key).update(msg).digest();
    const tmp = hashCons(new Uint8Array(32));
    hashC.outputLen = tmp.outputLen;
    hashC.blockLen = tmp.blockLen;
    hashC.create = (key) => hashCons(key);
    return hashC;
  }
  var poly1305 = /* @__PURE__ */ (() => wrapConstructorWithKey((key) => new Poly1305(key)))();

  // node_modules/@noble/ciphers/chacha.js
  function chachaCore(s, k, n, out, cnt, rounds = 20) {
    let y00 = s[0], y01 = s[1], y02 = s[2], y03 = s[3], y04 = k[0], y05 = k[1], y06 = k[2], y07 = k[3], y08 = k[4], y09 = k[5], y10 = k[6], y11 = k[7], y12 = cnt, y13 = n[0], y14 = n[1], y15 = n[2];
    let x00 = y00, x01 = y01, x02 = y02, x03 = y03, x04 = y04, x05 = y05, x06 = y06, x07 = y07, x08 = y08, x09 = y09, x10 = y10, x11 = y11, x12 = y12, x13 = y13, x14 = y14, x15 = y15;
    for (let r = 0; r < rounds; r += 2) {
      x00 = x00 + x04 | 0;
      x12 = rotl2(x12 ^ x00, 16);
      x08 = x08 + x12 | 0;
      x04 = rotl2(x04 ^ x08, 12);
      x00 = x00 + x04 | 0;
      x12 = rotl2(x12 ^ x00, 8);
      x08 = x08 + x12 | 0;
      x04 = rotl2(x04 ^ x08, 7);
      x01 = x01 + x05 | 0;
      x13 = rotl2(x13 ^ x01, 16);
      x09 = x09 + x13 | 0;
      x05 = rotl2(x05 ^ x09, 12);
      x01 = x01 + x05 | 0;
      x13 = rotl2(x13 ^ x01, 8);
      x09 = x09 + x13 | 0;
      x05 = rotl2(x05 ^ x09, 7);
      x02 = x02 + x06 | 0;
      x14 = rotl2(x14 ^ x02, 16);
      x10 = x10 + x14 | 0;
      x06 = rotl2(x06 ^ x10, 12);
      x02 = x02 + x06 | 0;
      x14 = rotl2(x14 ^ x02, 8);
      x10 = x10 + x14 | 0;
      x06 = rotl2(x06 ^ x10, 7);
      x03 = x03 + x07 | 0;
      x15 = rotl2(x15 ^ x03, 16);
      x11 = x11 + x15 | 0;
      x07 = rotl2(x07 ^ x11, 12);
      x03 = x03 + x07 | 0;
      x15 = rotl2(x15 ^ x03, 8);
      x11 = x11 + x15 | 0;
      x07 = rotl2(x07 ^ x11, 7);
      x00 = x00 + x05 | 0;
      x15 = rotl2(x15 ^ x00, 16);
      x10 = x10 + x15 | 0;
      x05 = rotl2(x05 ^ x10, 12);
      x00 = x00 + x05 | 0;
      x15 = rotl2(x15 ^ x00, 8);
      x10 = x10 + x15 | 0;
      x05 = rotl2(x05 ^ x10, 7);
      x01 = x01 + x06 | 0;
      x12 = rotl2(x12 ^ x01, 16);
      x11 = x11 + x12 | 0;
      x06 = rotl2(x06 ^ x11, 12);
      x01 = x01 + x06 | 0;
      x12 = rotl2(x12 ^ x01, 8);
      x11 = x11 + x12 | 0;
      x06 = rotl2(x06 ^ x11, 7);
      x02 = x02 + x07 | 0;
      x13 = rotl2(x13 ^ x02, 16);
      x08 = x08 + x13 | 0;
      x07 = rotl2(x07 ^ x08, 12);
      x02 = x02 + x07 | 0;
      x13 = rotl2(x13 ^ x02, 8);
      x08 = x08 + x13 | 0;
      x07 = rotl2(x07 ^ x08, 7);
      x03 = x03 + x04 | 0;
      x14 = rotl2(x14 ^ x03, 16);
      x09 = x09 + x14 | 0;
      x04 = rotl2(x04 ^ x09, 12);
      x03 = x03 + x04 | 0;
      x14 = rotl2(x14 ^ x03, 8);
      x09 = x09 + x14 | 0;
      x04 = rotl2(x04 ^ x09, 7);
    }
    let oi = 0;
    out[oi++] = y00 + x00 | 0;
    out[oi++] = y01 + x01 | 0;
    out[oi++] = y02 + x02 | 0;
    out[oi++] = y03 + x03 | 0;
    out[oi++] = y04 + x04 | 0;
    out[oi++] = y05 + x05 | 0;
    out[oi++] = y06 + x06 | 0;
    out[oi++] = y07 + x07 | 0;
    out[oi++] = y08 + x08 | 0;
    out[oi++] = y09 + x09 | 0;
    out[oi++] = y10 + x10 | 0;
    out[oi++] = y11 + x11 | 0;
    out[oi++] = y12 + x12 | 0;
    out[oi++] = y13 + x13 | 0;
    out[oi++] = y14 + x14 | 0;
    out[oi++] = y15 + x15 | 0;
  }
  function hchacha(s, k, i4, out) {
    let x00 = s[0], x01 = s[1], x02 = s[2], x03 = s[3], x04 = k[0], x05 = k[1], x06 = k[2], x07 = k[3], x08 = k[4], x09 = k[5], x10 = k[6], x11 = k[7], x12 = i4[0], x13 = i4[1], x14 = i4[2], x15 = i4[3];
    for (let r = 0; r < 20; r += 2) {
      x00 = x00 + x04 | 0;
      x12 = rotl2(x12 ^ x00, 16);
      x08 = x08 + x12 | 0;
      x04 = rotl2(x04 ^ x08, 12);
      x00 = x00 + x04 | 0;
      x12 = rotl2(x12 ^ x00, 8);
      x08 = x08 + x12 | 0;
      x04 = rotl2(x04 ^ x08, 7);
      x01 = x01 + x05 | 0;
      x13 = rotl2(x13 ^ x01, 16);
      x09 = x09 + x13 | 0;
      x05 = rotl2(x05 ^ x09, 12);
      x01 = x01 + x05 | 0;
      x13 = rotl2(x13 ^ x01, 8);
      x09 = x09 + x13 | 0;
      x05 = rotl2(x05 ^ x09, 7);
      x02 = x02 + x06 | 0;
      x14 = rotl2(x14 ^ x02, 16);
      x10 = x10 + x14 | 0;
      x06 = rotl2(x06 ^ x10, 12);
      x02 = x02 + x06 | 0;
      x14 = rotl2(x14 ^ x02, 8);
      x10 = x10 + x14 | 0;
      x06 = rotl2(x06 ^ x10, 7);
      x03 = x03 + x07 | 0;
      x15 = rotl2(x15 ^ x03, 16);
      x11 = x11 + x15 | 0;
      x07 = rotl2(x07 ^ x11, 12);
      x03 = x03 + x07 | 0;
      x15 = rotl2(x15 ^ x03, 8);
      x11 = x11 + x15 | 0;
      x07 = rotl2(x07 ^ x11, 7);
      x00 = x00 + x05 | 0;
      x15 = rotl2(x15 ^ x00, 16);
      x10 = x10 + x15 | 0;
      x05 = rotl2(x05 ^ x10, 12);
      x00 = x00 + x05 | 0;
      x15 = rotl2(x15 ^ x00, 8);
      x10 = x10 + x15 | 0;
      x05 = rotl2(x05 ^ x10, 7);
      x01 = x01 + x06 | 0;
      x12 = rotl2(x12 ^ x01, 16);
      x11 = x11 + x12 | 0;
      x06 = rotl2(x06 ^ x11, 12);
      x01 = x01 + x06 | 0;
      x12 = rotl2(x12 ^ x01, 8);
      x11 = x11 + x12 | 0;
      x06 = rotl2(x06 ^ x11, 7);
      x02 = x02 + x07 | 0;
      x13 = rotl2(x13 ^ x02, 16);
      x08 = x08 + x13 | 0;
      x07 = rotl2(x07 ^ x08, 12);
      x02 = x02 + x07 | 0;
      x13 = rotl2(x13 ^ x02, 8);
      x08 = x08 + x13 | 0;
      x07 = rotl2(x07 ^ x08, 7);
      x03 = x03 + x04 | 0;
      x14 = rotl2(x14 ^ x03, 16);
      x09 = x09 + x14 | 0;
      x04 = rotl2(x04 ^ x09, 12);
      x03 = x03 + x04 | 0;
      x14 = rotl2(x14 ^ x03, 8);
      x09 = x09 + x14 | 0;
      x04 = rotl2(x04 ^ x09, 7);
    }
    let oi = 0;
    out[oi++] = x00;
    out[oi++] = x01;
    out[oi++] = x02;
    out[oi++] = x03;
    out[oi++] = x12;
    out[oi++] = x13;
    out[oi++] = x14;
    out[oi++] = x15;
  }
  var chacha20 = /* @__PURE__ */ createCipher(chachaCore, {
    counterRight: false,
    counterLength: 4,
    allowShortKeys: false
  });
  var xchacha20 = /* @__PURE__ */ createCipher(chachaCore, {
    counterRight: false,
    counterLength: 8,
    extendNonceFn: hchacha,
    allowShortKeys: false
  });
  var ZEROS16 = /* @__PURE__ */ new Uint8Array(16);
  var updatePadded = (h, msg) => {
    h.update(msg);
    const leftover = msg.length % 16;
    if (leftover)
      h.update(ZEROS16.subarray(leftover));
  };
  var ZEROS32 = /* @__PURE__ */ new Uint8Array(32);
  function computeTag(fn, key, nonce, ciphertext, AAD) {
    if (AAD !== void 0)
      abytes2(AAD, void 0, "AAD");
    const authKey = fn(key, nonce, ZEROS32);
    const lengths = u64Lengths(ciphertext.length, AAD ? AAD.length : 0, true);
    const h = poly1305.create(authKey);
    if (AAD)
      updatePadded(h, AAD);
    updatePadded(h, ciphertext);
    h.update(lengths);
    const res = h.digest();
    clean2(authKey, lengths);
    return res;
  }
  var _poly1305_aead = (xorStream) => (key, nonce, AAD) => {
    const tagLength = 16;
    return {
      encrypt(plaintext, output) {
        const plength = plaintext.length;
        output = getOutput(plength + tagLength, output, false);
        output.set(plaintext);
        const oPlain = output.subarray(0, -tagLength);
        xorStream(key, nonce, oPlain, oPlain, 1);
        const tag = computeTag(xorStream, key, nonce, oPlain, AAD);
        output.set(tag, plength);
        clean2(tag);
        return output;
      },
      decrypt(ciphertext, output) {
        output = getOutput(ciphertext.length - tagLength, output, false);
        const data = ciphertext.subarray(0, -tagLength);
        const passedTag = ciphertext.subarray(-tagLength);
        const tag = computeTag(xorStream, key, nonce, data, AAD);
        if (!equalBytes(passedTag, tag))
          throw new Error("invalid tag");
        output.set(ciphertext.subarray(0, -tagLength));
        xorStream(key, nonce, output, output, 1);
        clean2(tag);
        return output;
      }
    };
  };
  var chacha20poly1305 = /* @__PURE__ */ wrapCipher({ blockSize: 64, nonceLength: 12, tagLength: 16 }, _poly1305_aead(chacha20));
  var xchacha20poly1305 = /* @__PURE__ */ wrapCipher({ blockSize: 64, nonceLength: 24, tagLength: 16 }, _poly1305_aead(xchacha20));

  // node_modules/@noble/hashes/hkdf.js
  function extract(hash2, ikm, salt) {
    ahash(hash2);
    if (salt === void 0)
      salt = new Uint8Array(hash2.outputLen);
    return hmac(hash2, salt, ikm);
  }
  var HKDF_COUNTER = /* @__PURE__ */ Uint8Array.of(0);
  var EMPTY_BUFFER = /* @__PURE__ */ Uint8Array.of();
  function expand(hash2, prk, info, length = 32) {
    ahash(hash2);
    anumber(length, "length");
    const olen = hash2.outputLen;
    if (length > 255 * olen)
      throw new Error("Length must be <= 255*HashLen");
    const blocks = Math.ceil(length / olen);
    if (info === void 0)
      info = EMPTY_BUFFER;
    else
      abytes(info, void 0, "info");
    const okm = new Uint8Array(blocks * olen);
    const HMAC = hmac.create(hash2, prk);
    const HMACTmp = HMAC._cloneInto();
    const T = new Uint8Array(HMAC.outputLen);
    for (let counter = 0; counter < blocks; counter++) {
      HKDF_COUNTER[0] = counter + 1;
      HMACTmp.update(counter === 0 ? EMPTY_BUFFER : T).update(info).update(HKDF_COUNTER).digestInto(T);
      okm.set(T, olen * counter);
      HMAC._cloneInto(HMACTmp);
    }
    HMAC.destroy();
    HMACTmp.destroy();
    clean(T, HKDF_COUNTER);
    return okm.slice(0, length);
  }

  // node_modules/@scure/base/index.js
  function isBytes3(a) {
    return a instanceof Uint8Array || ArrayBuffer.isView(a) && a.constructor.name === "Uint8Array";
  }
  function abytes3(b) {
    if (!isBytes3(b))
      throw new Error("Uint8Array expected");
  }
  function isArrayOf(isString, arr) {
    if (!Array.isArray(arr))
      return false;
    if (arr.length === 0)
      return true;
    if (isString) {
      return arr.every((item) => typeof item === "string");
    } else {
      return arr.every((item) => Number.isSafeInteger(item));
    }
  }
  function afn(input) {
    if (typeof input !== "function")
      throw new Error("function expected");
    return true;
  }
  function astr(label, input) {
    if (typeof input !== "string")
      throw new Error(`${label}: string expected`);
    return true;
  }
  function anumber3(n) {
    if (!Number.isSafeInteger(n))
      throw new Error(`invalid integer: ${n}`);
  }
  function aArr(input) {
    if (!Array.isArray(input))
      throw new Error("array expected");
  }
  function astrArr(label, input) {
    if (!isArrayOf(true, input))
      throw new Error(`${label}: array of strings expected`);
  }
  function anumArr(label, input) {
    if (!isArrayOf(false, input))
      throw new Error(`${label}: array of numbers expected`);
  }
  // @__NO_SIDE_EFFECTS__
  function chain(...args) {
    const id = (a) => a;
    const wrap = (a, b) => (c) => a(b(c));
    const encode = args.map((x) => x.encode).reduceRight(wrap, id);
    const decode4 = args.map((x) => x.decode).reduce(wrap, id);
    return { encode, decode: decode4 };
  }
  // @__NO_SIDE_EFFECTS__
  function alphabet(letters) {
    const lettersA = typeof letters === "string" ? letters.split("") : letters;
    const len = lettersA.length;
    astrArr("alphabet", lettersA);
    const indexes = new Map(lettersA.map((l, i4) => [l, i4]));
    return {
      encode: (digits) => {
        aArr(digits);
        return digits.map((i4) => {
          if (!Number.isSafeInteger(i4) || i4 < 0 || i4 >= len)
            throw new Error(`alphabet.encode: digit index outside alphabet "${i4}". Allowed: ${letters}`);
          return lettersA[i4];
        });
      },
      decode: (input) => {
        aArr(input);
        return input.map((letter) => {
          astr("alphabet.decode", letter);
          const i4 = indexes.get(letter);
          if (i4 === void 0)
            throw new Error(`Unknown letter: "${letter}". Allowed: ${letters}`);
          return i4;
        });
      }
    };
  }
  // @__NO_SIDE_EFFECTS__
  function join(separator = "") {
    astr("join", separator);
    return {
      encode: (from) => {
        astrArr("join.decode", from);
        return from.join(separator);
      },
      decode: (to) => {
        astr("join.decode", to);
        return to.split(separator);
      }
    };
  }
  // @__NO_SIDE_EFFECTS__
  function padding(bits, chr = "=") {
    anumber3(bits);
    astr("padding", chr);
    return {
      encode(data) {
        astrArr("padding.encode", data);
        while (data.length * bits % 8)
          data.push(chr);
        return data;
      },
      decode(input) {
        astrArr("padding.decode", input);
        let end = input.length;
        if (end * bits % 8)
          throw new Error("padding: invalid, string should have whole number of bytes");
        for (; end > 0 && input[end - 1] === chr; end--) {
          const last = end - 1;
          const byte = last * bits;
          if (byte % 8 === 0)
            throw new Error("padding: invalid, string has too much padding");
        }
        return input.slice(0, end);
      }
    };
  }
  function convertRadix(data, from, to) {
    if (from < 2)
      throw new Error(`convertRadix: invalid from=${from}, base cannot be less than 2`);
    if (to < 2)
      throw new Error(`convertRadix: invalid to=${to}, base cannot be less than 2`);
    aArr(data);
    if (!data.length)
      return [];
    let pos = 0;
    const res = [];
    const digits = Array.from(data, (d) => {
      anumber3(d);
      if (d < 0 || d >= from)
        throw new Error(`invalid integer: ${d}`);
      return d;
    });
    const dlen = digits.length;
    while (true) {
      let carry = 0;
      let done = true;
      for (let i4 = pos; i4 < dlen; i4++) {
        const digit = digits[i4];
        const fromCarry = from * carry;
        const digitBase = fromCarry + digit;
        if (!Number.isSafeInteger(digitBase) || fromCarry / from !== carry || digitBase - digit !== fromCarry) {
          throw new Error("convertRadix: carry overflow");
        }
        const div = digitBase / to;
        carry = digitBase % to;
        const rounded = Math.floor(div);
        digits[i4] = rounded;
        if (!Number.isSafeInteger(rounded) || rounded * to + carry !== digitBase)
          throw new Error("convertRadix: carry overflow");
        if (!done)
          continue;
        else if (!rounded)
          pos = i4;
        else
          done = false;
      }
      res.push(carry);
      if (done)
        break;
    }
    for (let i4 = 0; i4 < data.length - 1 && data[i4] === 0; i4++)
      res.push(0);
    return res.reverse();
  }
  var gcd = (a, b) => b === 0 ? a : gcd(b, a % b);
  var radix2carry = /* @__NO_SIDE_EFFECTS__ */ (from, to) => from + (to - gcd(from, to));
  var powers = /* @__PURE__ */ (() => {
    let res = [];
    for (let i4 = 0; i4 < 40; i4++)
      res.push(2 ** i4);
    return res;
  })();
  function convertRadix2(data, from, to, padding2) {
    aArr(data);
    if (from <= 0 || from > 32)
      throw new Error(`convertRadix2: wrong from=${from}`);
    if (to <= 0 || to > 32)
      throw new Error(`convertRadix2: wrong to=${to}`);
    if (/* @__PURE__ */ radix2carry(from, to) > 32) {
      throw new Error(`convertRadix2: carry overflow from=${from} to=${to} carryBits=${/* @__PURE__ */ radix2carry(from, to)}`);
    }
    let carry = 0;
    let pos = 0;
    const max = powers[from];
    const mask = powers[to] - 1;
    const res = [];
    for (const n of data) {
      anumber3(n);
      if (n >= max)
        throw new Error(`convertRadix2: invalid data word=${n} from=${from}`);
      carry = carry << from | n;
      if (pos + from > 32)
        throw new Error(`convertRadix2: carry overflow pos=${pos} from=${from}`);
      pos += from;
      for (; pos >= to; pos -= to)
        res.push((carry >> pos - to & mask) >>> 0);
      const pow = powers[pos];
      if (pow === void 0)
        throw new Error("invalid carry");
      carry &= pow - 1;
    }
    carry = carry << to - pos & mask;
    if (!padding2 && pos >= from)
      throw new Error("Excess padding");
    if (!padding2 && carry > 0)
      throw new Error(`Non-zero padding: ${carry}`);
    if (padding2 && pos > 0)
      res.push(carry >>> 0);
    return res;
  }
  // @__NO_SIDE_EFFECTS__
  function radix(num2) {
    anumber3(num2);
    const _256 = 2 ** 8;
    return {
      encode: (bytes) => {
        if (!isBytes3(bytes))
          throw new Error("radix.encode input should be Uint8Array");
        return convertRadix(Array.from(bytes), _256, num2);
      },
      decode: (digits) => {
        anumArr("radix.decode", digits);
        return Uint8Array.from(convertRadix(digits, num2, _256));
      }
    };
  }
  // @__NO_SIDE_EFFECTS__
  function radix2(bits, revPadding = false) {
    anumber3(bits);
    if (bits <= 0 || bits > 32)
      throw new Error("radix2: bits should be in (0..32]");
    if (/* @__PURE__ */ radix2carry(8, bits) > 32 || /* @__PURE__ */ radix2carry(bits, 8) > 32)
      throw new Error("radix2: carry overflow");
    return {
      encode: (bytes) => {
        if (!isBytes3(bytes))
          throw new Error("radix2.encode input should be Uint8Array");
        return convertRadix2(Array.from(bytes), 8, bits, !revPadding);
      },
      decode: (digits) => {
        anumArr("radix2.decode", digits);
        return Uint8Array.from(convertRadix2(digits, bits, 8, revPadding));
      }
    };
  }
  function unsafeWrapper(fn) {
    afn(fn);
    return function(...args) {
      try {
        return fn.apply(null, args);
      } catch (e) {
      }
    };
  }
  function checksum(len, fn) {
    anumber3(len);
    afn(fn);
    return {
      encode(data) {
        if (!isBytes3(data))
          throw new Error("checksum.encode: input should be Uint8Array");
        const sum = fn(data).slice(0, len);
        const res = new Uint8Array(data.length + len);
        res.set(data);
        res.set(sum, data.length);
        return res;
      },
      decode(data) {
        if (!isBytes3(data))
          throw new Error("checksum.decode: input should be Uint8Array");
        const payload = data.slice(0, -len);
        const oldChecksum = data.slice(-len);
        const newChecksum = fn(payload).slice(0, len);
        for (let i4 = 0; i4 < len; i4++)
          if (newChecksum[i4] !== oldChecksum[i4])
            throw new Error("Invalid checksum");
        return payload;
      }
    };
  }
  var utils = {
    alphabet,
    chain,
    checksum,
    convertRadix,
    convertRadix2,
    radix,
    radix2,
    join,
    padding
  };
  var hasBase64Builtin = /* @__PURE__ */ (() => typeof Uint8Array.from([]).toBase64 === "function" && typeof Uint8Array.fromBase64 === "function")();
  var decodeBase64Builtin = (s, isUrl) => {
    astr("base64", s);
    const re = isUrl ? /^[A-Za-z0-9=_-]+$/ : /^[A-Za-z0-9=+/]+$/;
    const alphabet2 = isUrl ? "base64url" : "base64";
    if (s.length > 0 && !re.test(s))
      throw new Error("invalid base64");
    return Uint8Array.fromBase64(s, { alphabet: alphabet2, lastChunkHandling: "strict" });
  };
  var base64 = hasBase64Builtin ? {
    encode(b) {
      abytes3(b);
      return b.toBase64();
    },
    decode(s) {
      return decodeBase64Builtin(s, false);
    }
  } : /* @__PURE__ */ chain(/* @__PURE__ */ radix2(6), /* @__PURE__ */ alphabet("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/"), /* @__PURE__ */ padding(6), /* @__PURE__ */ join(""));
  var genBase58 = /* @__NO_SIDE_EFFECTS__ */ (abc) => /* @__PURE__ */ chain(/* @__PURE__ */ radix(58), /* @__PURE__ */ alphabet(abc), /* @__PURE__ */ join(""));
  var base58 = /* @__PURE__ */ genBase58("123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz");
  var createBase58check = (sha2562) => /* @__PURE__ */ chain(checksum(4, (data) => sha2562(sha2562(data))), base58);
  var BECH_ALPHABET = /* @__PURE__ */ chain(/* @__PURE__ */ alphabet("qpzry9x8gf2tvdw0s3jn54khce6mua7l"), /* @__PURE__ */ join(""));
  var POLYMOD_GENERATORS = [996825010, 642813549, 513874426, 1027748829, 705979059];
  function bech32Polymod(pre) {
    const b = pre >> 25;
    let chk = (pre & 33554431) << 5;
    for (let i4 = 0; i4 < POLYMOD_GENERATORS.length; i4++) {
      if ((b >> i4 & 1) === 1)
        chk ^= POLYMOD_GENERATORS[i4];
    }
    return chk;
  }
  function bechChecksum(prefix, words, encodingConst = 1) {
    const len = prefix.length;
    let chk = 1;
    for (let i4 = 0; i4 < len; i4++) {
      const c = prefix.charCodeAt(i4);
      if (c < 33 || c > 126)
        throw new Error(`Invalid prefix (${prefix})`);
      chk = bech32Polymod(chk) ^ c >> 5;
    }
    chk = bech32Polymod(chk);
    for (let i4 = 0; i4 < len; i4++)
      chk = bech32Polymod(chk) ^ prefix.charCodeAt(i4) & 31;
    for (let v of words)
      chk = bech32Polymod(chk) ^ v;
    for (let i4 = 0; i4 < 6; i4++)
      chk = bech32Polymod(chk);
    chk ^= encodingConst;
    return BECH_ALPHABET.encode(convertRadix2([chk % powers[30]], 30, 5, false));
  }
  // @__NO_SIDE_EFFECTS__
  function genBech32(encoding) {
    const ENCODING_CONST = encoding === "bech32" ? 1 : 734539939;
    const _words = /* @__PURE__ */ radix2(5);
    const fromWords = _words.decode;
    const toWords = _words.encode;
    const fromWordsUnsafe = unsafeWrapper(fromWords);
    function encode(prefix, words, limit = 90) {
      astr("bech32.encode prefix", prefix);
      if (isBytes3(words))
        words = Array.from(words);
      anumArr("bech32.encode", words);
      const plen = prefix.length;
      if (plen === 0)
        throw new TypeError(`Invalid prefix length ${plen}`);
      const actualLength = plen + 7 + words.length;
      if (limit !== false && actualLength > limit)
        throw new TypeError(`Length ${actualLength} exceeds limit ${limit}`);
      const lowered = prefix.toLowerCase();
      const sum = bechChecksum(lowered, words, ENCODING_CONST);
      return `${lowered}1${BECH_ALPHABET.encode(words)}${sum}`;
    }
    function decode4(str, limit = 90) {
      astr("bech32.decode input", str);
      const slen = str.length;
      if (slen < 8 || limit !== false && slen > limit)
        throw new TypeError(`invalid string length: ${slen} (${str}). Expected (8..${limit})`);
      const lowered = str.toLowerCase();
      if (str !== lowered && str !== str.toUpperCase())
        throw new Error(`String must be lowercase or uppercase`);
      const sepIndex = lowered.lastIndexOf("1");
      if (sepIndex === 0 || sepIndex === -1)
        throw new Error(`Letter "1" must be present between prefix and data only`);
      const prefix = lowered.slice(0, sepIndex);
      const data = lowered.slice(sepIndex + 1);
      if (data.length < 6)
        throw new Error("Data must be at least 6 characters long");
      const words = BECH_ALPHABET.decode(data).slice(0, -6);
      const sum = bechChecksum(prefix, words, ENCODING_CONST);
      if (!data.endsWith(sum))
        throw new Error(`Invalid checksum in ${str}: expected "${sum}"`);
      return { prefix, words };
    }
    const decodeUnsafe = unsafeWrapper(decode4);
    function decodeToBytes(str) {
      const { prefix, words } = decode4(str, false);
      return { prefix, words, bytes: fromWords(words) };
    }
    function encodeFromBytes(prefix, bytes) {
      return encode(prefix, toWords(bytes));
    }
    return {
      encode,
      decode: decode4,
      encodeFromBytes,
      decodeToBytes,
      decodeUnsafe,
      fromWords,
      fromWordsUnsafe,
      toWords
    };
  }
  var bech32 = /* @__PURE__ */ genBech32("bech32");

  // node_modules/nostr-tools/lib/esm/nip59.js
  var utf8Decoder3 = new TextDecoder("utf-8");
  var utf8Encoder3 = new TextEncoder();
  function isHex323(input) {
    if (input.length !== 64)
      return false;
    for (let i22 = 0; i22 < 64; i22++) {
      let cc = input.charCodeAt(i22);
      if (isNaN(cc) || cc < 48 || cc > 102 || cc > 57 && cc < 97) {
        return false;
      }
    }
    return true;
  }
  var minPlaintextSize = 1;
  var maxPlaintextSize = 4294967295;
  var extendedPrefixThreshold = 65536;
  function getConversationKey(privkeyA, pubkeyB) {
    const sharedX = secp256k1.getSharedSecret(privkeyA, hexToBytes("02" + pubkeyB)).subarray(1, 33);
    return extract(sha256, sharedX, utf8Encoder3.encode("nip44-v2"));
  }
  function getMessageKeys(conversationKey, nonce) {
    const keys = expand(sha256, conversationKey, nonce, 76);
    return {
      chacha_key: keys.subarray(0, 32),
      chacha_nonce: keys.subarray(32, 44),
      hmac_key: keys.subarray(44, 76)
    };
  }
  function calcPaddedLen(len) {
    if (!Number.isSafeInteger(len) || len < 1)
      throw new Error("expected positive integer");
    if (len <= 32)
      return 32;
    const nextPower = 2 ** (Math.floor(Math.log2(len - 1)) + 1);
    const chunk = nextPower <= 256 ? 32 : nextPower / 8;
    return chunk * (Math.floor((len - 1) / chunk) + 1);
  }
  function writeU16BE(num2) {
    if (!Number.isSafeInteger(num2) || num2 < minPlaintextSize || num2 > 65535)
      throw new Error("invalid plaintext size: must be between 1 and 65535 bytes");
    const arr = new Uint8Array(2);
    new DataView(arr.buffer).setUint16(0, num2, false);
    return arr;
  }
  function writeU32BE(num2) {
    if (!Number.isSafeInteger(num2) || num2 < extendedPrefixThreshold || num2 > maxPlaintextSize)
      throw new Error("invalid plaintext size: must be between 65536 and 4294967295 bytes");
    const arr = new Uint8Array(4);
    new DataView(arr.buffer).setUint32(0, num2, false);
    return arr;
  }
  function pad(plaintext) {
    const unpadded = utf8Encoder3.encode(plaintext);
    const unpaddedLen = unpadded.length;
    if (unpaddedLen < minPlaintextSize || unpaddedLen > maxPlaintextSize)
      throw new Error("invalid plaintext size: must be between 1 and 4294967295 bytes");
    const prefix = unpaddedLen >= extendedPrefixThreshold ? concatBytes(new Uint8Array([0, 0]), writeU32BE(unpaddedLen)) : writeU16BE(unpaddedLen);
    const suffix = new Uint8Array(calcPaddedLen(unpaddedLen) - unpaddedLen);
    return concatBytes(prefix, unpadded, suffix);
  }
  function unpad(padded) {
    const dv2 = new DataView(padded.buffer, padded.byteOffset, padded.byteLength);
    const firstTwo = dv2.getUint16(0);
    let unpaddedLen;
    let prefixLen;
    if (firstTwo === 0) {
      unpaddedLen = dv2.getUint32(2);
      if (unpaddedLen < extendedPrefixThreshold)
        throw new Error("invalid padding");
      prefixLen = 6;
    } else {
      unpaddedLen = firstTwo;
      prefixLen = 2;
    }
    const unpadded = padded.subarray(prefixLen, prefixLen + unpaddedLen);
    if (unpaddedLen < minPlaintextSize || unpaddedLen > maxPlaintextSize || unpadded.length !== unpaddedLen || padded.length !== prefixLen + calcPaddedLen(unpaddedLen))
      throw new Error("invalid padding");
    return utf8Decoder3.decode(unpadded);
  }
  function hmacAad(key, message, aad) {
    if (aad.length !== 32)
      throw new Error("AAD associated data must be 32 bytes");
    const combined = concatBytes(aad, message);
    return hmac(sha256, key, combined);
  }
  function decodePayload(payload) {
    if (typeof payload !== "string")
      throw new Error("payload must be a valid string");
    const plen = payload.length;
    if (plen < 132)
      throw new Error("invalid payload length: " + plen);
    if (payload[0] === "#")
      throw new Error("unknown encryption version");
    let data;
    try {
      data = base64.decode(payload);
    } catch (error2) {
      throw new Error("invalid base64: " + error2.message);
    }
    const dlen = data.length;
    if (dlen < 99)
      throw new Error("invalid data length: " + dlen);
    const vers = data[0];
    if (vers !== 2)
      throw new Error("unknown encryption version " + vers);
    return {
      nonce: data.subarray(1, 33),
      ciphertext: data.subarray(33, -32),
      mac: data.subarray(-32)
    };
  }
  function encrypt(plaintext, conversationKey, nonce = randomBytes(32)) {
    const { chacha_key, chacha_nonce, hmac_key } = getMessageKeys(conversationKey, nonce);
    const padded = pad(plaintext);
    const ciphertext = chacha20(chacha_key, chacha_nonce, padded);
    const mac = hmacAad(hmac_key, ciphertext, nonce);
    return base64.encode(concatBytes(new Uint8Array([2]), nonce, ciphertext, mac));
  }
  function decrypt(payload, conversationKey) {
    const { nonce, ciphertext, mac } = decodePayload(payload);
    const { chacha_key, chacha_nonce, hmac_key } = getMessageKeys(conversationKey, nonce);
    const calculatedMac = hmacAad(hmac_key, ciphertext, nonce);
    if (!equalBytes(calculatedMac, mac))
      throw new Error("invalid MAC");
    const padded = chacha20(chacha_key, chacha_nonce, ciphertext);
    return unpad(padded);
  }
  var verifiedSymbol3 = /* @__PURE__ */ Symbol("verified");
  var isRecord3 = (obj) => obj instanceof Object;
  function validateEvent3(event) {
    if (!isRecord3(event))
      return false;
    if (typeof event.kind !== "number")
      return false;
    if (typeof event.content !== "string")
      return false;
    if (typeof event.created_at !== "number")
      return false;
    if (typeof event.pubkey !== "string")
      return false;
    if (!isHex323(event.pubkey))
      return false;
    if (!Array.isArray(event.tags))
      return false;
    for (let i22 = 0; i22 < event.tags.length; i22++) {
      let tag = event.tags[i22];
      if (!Array.isArray(tag))
        return false;
      for (let j = 0; j < tag.length; j++) {
        if (typeof tag[j] !== "string")
          return false;
      }
    }
    return true;
  }
  var JS3 = class {
    generateSecretKey() {
      return schnorr.utils.randomSecretKey();
    }
    getPublicKey(secretKey) {
      return bytesToHex(schnorr.getPublicKey(secretKey));
    }
    finalizeEvent(t, secretKey) {
      const event = t;
      event.pubkey = bytesToHex(schnorr.getPublicKey(secretKey));
      event.id = getEventHash3(event);
      event.sig = bytesToHex(schnorr.sign(hexToBytes(getEventHash3(event)), secretKey));
      event[verifiedSymbol3] = true;
      return event;
    }
    verifyEvent(event) {
      if (typeof event[verifiedSymbol3] === "boolean")
        return event[verifiedSymbol3];
      try {
        const hash2 = getEventHash3(event);
        if (hash2 !== event.id) {
          event[verifiedSymbol3] = false;
          return false;
        }
        const valid = schnorr.verify(hexToBytes(event.sig), hexToBytes(hash2), hexToBytes(event.pubkey));
        event[verifiedSymbol3] = valid;
        return valid;
      } catch (err) {
        event[verifiedSymbol3] = false;
        return false;
      }
    }
  };
  function serializeEvent3(evt) {
    if (!validateEvent3(evt))
      throw new Error("can't serialize event with wrong or missing properties");
    return JSON.stringify([0, evt.pubkey, evt.created_at, evt.kind, evt.tags, evt.content]);
  }
  function getEventHash3(event) {
    let eventHash = sha256(utf8Encoder3.encode(serializeEvent3(event)));
    return bytesToHex(eventHash);
  }
  var i3 = new JS3();
  var generateSecretKey3 = i3.generateSecretKey;
  var getPublicKey3 = i3.getPublicKey;
  var finalizeEvent3 = i3.finalizeEvent;
  var verifyEvent3 = i3.verifyEvent;
  var Seal = 13;
  var GiftWrap = 1059;
  var TWO_DAYS = 2 * 24 * 60 * 60;
  var now = () => Math.round(Date.now() / 1e3);
  var randomNow = () => Math.round(now() - Math.random() * TWO_DAYS);
  var nip44ConversationKey = (privateKey, publicKey) => getConversationKey(privateKey, publicKey);
  var nip44Encrypt = (data, privateKey, publicKey) => encrypt(JSON.stringify(data), nip44ConversationKey(privateKey, publicKey));
  var nip44Decrypt = (data, privateKey) => JSON.parse(decrypt(data.content, nip44ConversationKey(privateKey, data.pubkey)));
  function createRumor(event, privateKey) {
    const rumor = {
      created_at: now(),
      content: "",
      tags: [],
      ...event,
      pubkey: getPublicKey3(privateKey)
    };
    rumor.id = getEventHash3(rumor);
    return rumor;
  }
  function createSeal(rumor, privateKey, recipientPublicKey) {
    return finalizeEvent3(
      {
        kind: Seal,
        content: nip44Encrypt(rumor, privateKey, recipientPublicKey),
        created_at: randomNow(),
        tags: []
      },
      privateKey
    );
  }
  function unwrapEvent(wrap, recipientPrivateKey) {
    if (wrap.kind !== GiftWrap) {
      throw new Error(`unexpected wrap kind ${wrap.kind}, expected ${GiftWrap}`);
    }
    const seal = nip44Decrypt(wrap, recipientPrivateKey);
    if (seal.kind !== Seal) {
      throw new Error(`unexpected seal kind ${seal.kind}, expected ${Seal}`);
    }
    if (!verifyEvent3(seal)) {
      throw new Error("seal signature is invalid");
    }
    const rumor = nip44Decrypt(seal, recipientPrivateKey);
    if (rumor.pubkey !== seal.pubkey) {
      throw new Error(`rumor pubkey ${rumor.pubkey} does not match seal pubkey ${seal.pubkey}`);
    }
    return rumor;
  }

  // node_modules/nostr-tools/lib/esm/nip44.js
  var utf8Decoder4 = new TextDecoder("utf-8");
  var utf8Encoder4 = new TextEncoder();
  var minPlaintextSize2 = 1;
  var maxPlaintextSize2 = 4294967295;
  var extendedPrefixThreshold2 = 65536;
  function getConversationKey2(privkeyA, pubkeyB) {
    const sharedX = secp256k1.getSharedSecret(privkeyA, hexToBytes("02" + pubkeyB)).subarray(1, 33);
    return extract(sha256, sharedX, utf8Encoder4.encode("nip44-v2"));
  }
  function getMessageKeys2(conversationKey, nonce) {
    const keys = expand(sha256, conversationKey, nonce, 76);
    return {
      chacha_key: keys.subarray(0, 32),
      chacha_nonce: keys.subarray(32, 44),
      hmac_key: keys.subarray(44, 76)
    };
  }
  function calcPaddedLen2(len) {
    if (!Number.isSafeInteger(len) || len < 1)
      throw new Error("expected positive integer");
    if (len <= 32)
      return 32;
    const nextPower = 2 ** (Math.floor(Math.log2(len - 1)) + 1);
    const chunk = nextPower <= 256 ? 32 : nextPower / 8;
    return chunk * (Math.floor((len - 1) / chunk) + 1);
  }
  function writeU16BE2(num2) {
    if (!Number.isSafeInteger(num2) || num2 < minPlaintextSize2 || num2 > 65535)
      throw new Error("invalid plaintext size: must be between 1 and 65535 bytes");
    const arr = new Uint8Array(2);
    new DataView(arr.buffer).setUint16(0, num2, false);
    return arr;
  }
  function writeU32BE2(num2) {
    if (!Number.isSafeInteger(num2) || num2 < extendedPrefixThreshold2 || num2 > maxPlaintextSize2)
      throw new Error("invalid plaintext size: must be between 65536 and 4294967295 bytes");
    const arr = new Uint8Array(4);
    new DataView(arr.buffer).setUint32(0, num2, false);
    return arr;
  }
  function pad2(plaintext) {
    const unpadded = utf8Encoder4.encode(plaintext);
    const unpaddedLen = unpadded.length;
    if (unpaddedLen < minPlaintextSize2 || unpaddedLen > maxPlaintextSize2)
      throw new Error("invalid plaintext size: must be between 1 and 4294967295 bytes");
    const prefix = unpaddedLen >= extendedPrefixThreshold2 ? concatBytes(new Uint8Array([0, 0]), writeU32BE2(unpaddedLen)) : writeU16BE2(unpaddedLen);
    const suffix = new Uint8Array(calcPaddedLen2(unpaddedLen) - unpaddedLen);
    return concatBytes(prefix, unpadded, suffix);
  }
  function unpad2(padded) {
    const dv2 = new DataView(padded.buffer, padded.byteOffset, padded.byteLength);
    const firstTwo = dv2.getUint16(0);
    let unpaddedLen;
    let prefixLen;
    if (firstTwo === 0) {
      unpaddedLen = dv2.getUint32(2);
      if (unpaddedLen < extendedPrefixThreshold2)
        throw new Error("invalid padding");
      prefixLen = 6;
    } else {
      unpaddedLen = firstTwo;
      prefixLen = 2;
    }
    const unpadded = padded.subarray(prefixLen, prefixLen + unpaddedLen);
    if (unpaddedLen < minPlaintextSize2 || unpaddedLen > maxPlaintextSize2 || unpadded.length !== unpaddedLen || padded.length !== prefixLen + calcPaddedLen2(unpaddedLen))
      throw new Error("invalid padding");
    return utf8Decoder4.decode(unpadded);
  }
  function hmacAad2(key, message, aad) {
    if (aad.length !== 32)
      throw new Error("AAD associated data must be 32 bytes");
    const combined = concatBytes(aad, message);
    return hmac(sha256, key, combined);
  }
  function decodePayload2(payload) {
    if (typeof payload !== "string")
      throw new Error("payload must be a valid string");
    const plen = payload.length;
    if (plen < 132)
      throw new Error("invalid payload length: " + plen);
    if (payload[0] === "#")
      throw new Error("unknown encryption version");
    let data;
    try {
      data = base64.decode(payload);
    } catch (error2) {
      throw new Error("invalid base64: " + error2.message);
    }
    const dlen = data.length;
    if (dlen < 99)
      throw new Error("invalid data length: " + dlen);
    const vers = data[0];
    if (vers !== 2)
      throw new Error("unknown encryption version " + vers);
    return {
      nonce: data.subarray(1, 33),
      ciphertext: data.subarray(33, -32),
      mac: data.subarray(-32)
    };
  }
  function encrypt2(plaintext, conversationKey, nonce = randomBytes(32)) {
    const { chacha_key, chacha_nonce, hmac_key } = getMessageKeys2(conversationKey, nonce);
    const padded = pad2(plaintext);
    const ciphertext = chacha20(chacha_key, chacha_nonce, padded);
    const mac = hmacAad2(hmac_key, ciphertext, nonce);
    return base64.encode(concatBytes(new Uint8Array([2]), nonce, ciphertext, mac));
  }
  function decrypt2(payload, conversationKey) {
    const { nonce, ciphertext, mac } = decodePayload2(payload);
    const { chacha_key, chacha_nonce, hmac_key } = getMessageKeys2(conversationKey, nonce);
    const calculatedMac = hmacAad2(hmac_key, ciphertext, nonce);
    if (!equalBytes(calculatedMac, mac))
      throw new Error("invalid MAC");
    const padded = chacha20(chacha_key, chacha_nonce, ciphertext);
    return unpad2(padded);
  }

  // node_modules/nostr-tools/lib/esm/nip19.js
  var utf8Decoder5 = new TextDecoder("utf-8");
  var utf8Encoder5 = new TextEncoder();
  var Bech32MaxSize = 5e3;
  function decode(code) {
    let { prefix, words } = bech32.decode(code, Bech32MaxSize);
    let data = new Uint8Array(bech32.fromWords(words));
    switch (prefix) {
      case "nprofile": {
        let tlv = parseTLV(data);
        if (!tlv[0]?.[0])
          throw new Error("missing TLV 0 for nprofile");
        if (tlv[0][0].length !== 32)
          throw new Error("TLV 0 should be 32 bytes");
        return {
          type: "nprofile",
          data: {
            pubkey: bytesToHex(tlv[0][0]),
            relays: tlv[1] ? tlv[1].map((d) => utf8Decoder5.decode(d)) : []
          }
        };
      }
      case "nevent": {
        let tlv = parseTLV(data);
        if (!tlv[0]?.[0])
          throw new Error("missing TLV 0 for nevent");
        if (tlv[0][0].length !== 32)
          throw new Error("TLV 0 should be 32 bytes");
        if (tlv[2] && tlv[2][0].length !== 32)
          throw new Error("TLV 2 should be 32 bytes");
        if (tlv[3] && tlv[3][0].length !== 4)
          throw new Error("TLV 3 should be 4 bytes");
        return {
          type: "nevent",
          data: {
            id: bytesToHex(tlv[0][0]),
            relays: tlv[1] ? tlv[1].map((d) => utf8Decoder5.decode(d)) : [],
            author: tlv[2]?.[0] ? bytesToHex(tlv[2][0]) : void 0,
            kind: tlv[3]?.[0] ? parseInt(bytesToHex(tlv[3][0]), 16) : void 0
          }
        };
      }
      case "naddr": {
        let tlv = parseTLV(data);
        if (!tlv[0]?.[0])
          throw new Error("missing TLV 0 for naddr");
        if (!tlv[2]?.[0])
          throw new Error("missing TLV 2 for naddr");
        if (tlv[2][0].length !== 32)
          throw new Error("TLV 2 should be 32 bytes");
        if (!tlv[3]?.[0])
          throw new Error("missing TLV 3 for naddr");
        if (tlv[3][0].length !== 4)
          throw new Error("TLV 3 should be 4 bytes");
        return {
          type: "naddr",
          data: {
            identifier: utf8Decoder5.decode(tlv[0][0]),
            pubkey: bytesToHex(tlv[2][0]),
            kind: parseInt(bytesToHex(tlv[3][0]), 16),
            relays: tlv[1] ? tlv[1].map((d) => utf8Decoder5.decode(d)) : []
          }
        };
      }
      case "nsec":
        return { type: prefix, data };
      case "npub":
      case "note":
        return { type: prefix, data: bytesToHex(data) };
      default:
        throw new Error(`unknown prefix ${prefix}`);
    }
  }
  function parseTLV(data) {
    let result = {};
    let rest = data;
    while (rest.length > 0) {
      if (rest.length < 2)
        throw new Error("not enough data to read TLV");
      let t = rest[0];
      let l = rest[1];
      let v = rest.slice(2, 2 + l);
      rest = rest.slice(2 + l);
      if (v.length < l)
        throw new Error(`not enough data to read on TLV ${t}`);
      result[t] = result[t] || [];
      result[t].push(v);
    }
    return result;
  }
  function npubEncode(hex2) {
    return encodeBytes("npub", hexToBytes(hex2));
  }
  function encodeBech32(prefix, data) {
    let words = bech32.toWords(data);
    return bech32.encode(prefix, words, Bech32MaxSize);
  }
  function encodeBytes(prefix, bytes) {
    return encodeBech32(prefix, bytes);
  }

  // node_modules/@scure/bip39/wordlists/english.js
  var wordlist = `abandon
ability
able
about
above
absent
absorb
abstract
absurd
abuse
access
accident
account
accuse
achieve
acid
acoustic
acquire
across
act
action
actor
actress
actual
adapt
add
addict
address
adjust
admit
adult
advance
advice
aerobic
affair
afford
afraid
again
age
agent
agree
ahead
aim
air
airport
aisle
alarm
album
alcohol
alert
alien
all
alley
allow
almost
alone
alpha
already
also
alter
always
amateur
amazing
among
amount
amused
analyst
anchor
ancient
anger
angle
angry
animal
ankle
announce
annual
another
answer
antenna
antique
anxiety
any
apart
apology
appear
apple
approve
april
arch
arctic
area
arena
argue
arm
armed
armor
army
around
arrange
arrest
arrive
arrow
art
artefact
artist
artwork
ask
aspect
assault
asset
assist
assume
asthma
athlete
atom
attack
attend
attitude
attract
auction
audit
august
aunt
author
auto
autumn
average
avocado
avoid
awake
aware
away
awesome
awful
awkward
axis
baby
bachelor
bacon
badge
bag
balance
balcony
ball
bamboo
banana
banner
bar
barely
bargain
barrel
base
basic
basket
battle
beach
bean
beauty
because
become
beef
before
begin
behave
behind
believe
below
belt
bench
benefit
best
betray
better
between
beyond
bicycle
bid
bike
bind
biology
bird
birth
bitter
black
blade
blame
blanket
blast
bleak
bless
blind
blood
blossom
blouse
blue
blur
blush
board
boat
body
boil
bomb
bone
bonus
book
boost
border
boring
borrow
boss
bottom
bounce
box
boy
bracket
brain
brand
brass
brave
bread
breeze
brick
bridge
brief
bright
bring
brisk
broccoli
broken
bronze
broom
brother
brown
brush
bubble
buddy
budget
buffalo
build
bulb
bulk
bullet
bundle
bunker
burden
burger
burst
bus
business
busy
butter
buyer
buzz
cabbage
cabin
cable
cactus
cage
cake
call
calm
camera
camp
can
canal
cancel
candy
cannon
canoe
canvas
canyon
capable
capital
captain
car
carbon
card
cargo
carpet
carry
cart
case
cash
casino
castle
casual
cat
catalog
catch
category
cattle
caught
cause
caution
cave
ceiling
celery
cement
census
century
cereal
certain
chair
chalk
champion
change
chaos
chapter
charge
chase
chat
cheap
check
cheese
chef
cherry
chest
chicken
chief
child
chimney
choice
choose
chronic
chuckle
chunk
churn
cigar
cinnamon
circle
citizen
city
civil
claim
clap
clarify
claw
clay
clean
clerk
clever
click
client
cliff
climb
clinic
clip
clock
clog
close
cloth
cloud
clown
club
clump
cluster
clutch
coach
coast
coconut
code
coffee
coil
coin
collect
color
column
combine
come
comfort
comic
common
company
concert
conduct
confirm
congress
connect
consider
control
convince
cook
cool
copper
copy
coral
core
corn
correct
cost
cotton
couch
country
couple
course
cousin
cover
coyote
crack
cradle
craft
cram
crane
crash
crater
crawl
crazy
cream
credit
creek
crew
cricket
crime
crisp
critic
crop
cross
crouch
crowd
crucial
cruel
cruise
crumble
crunch
crush
cry
crystal
cube
culture
cup
cupboard
curious
current
curtain
curve
cushion
custom
cute
cycle
dad
damage
damp
dance
danger
daring
dash
daughter
dawn
day
deal
debate
debris
decade
december
decide
decline
decorate
decrease
deer
defense
define
defy
degree
delay
deliver
demand
demise
denial
dentist
deny
depart
depend
deposit
depth
deputy
derive
describe
desert
design
desk
despair
destroy
detail
detect
develop
device
devote
diagram
dial
diamond
diary
dice
diesel
diet
differ
digital
dignity
dilemma
dinner
dinosaur
direct
dirt
disagree
discover
disease
dish
dismiss
disorder
display
distance
divert
divide
divorce
dizzy
doctor
document
dog
doll
dolphin
domain
donate
donkey
donor
door
dose
double
dove
draft
dragon
drama
drastic
draw
dream
dress
drift
drill
drink
drip
drive
drop
drum
dry
duck
dumb
dune
during
dust
dutch
duty
dwarf
dynamic
eager
eagle
early
earn
earth
easily
east
easy
echo
ecology
economy
edge
edit
educate
effort
egg
eight
either
elbow
elder
electric
elegant
element
elephant
elevator
elite
else
embark
embody
embrace
emerge
emotion
employ
empower
empty
enable
enact
end
endless
endorse
enemy
energy
enforce
engage
engine
enhance
enjoy
enlist
enough
enrich
enroll
ensure
enter
entire
entry
envelope
episode
equal
equip
era
erase
erode
erosion
error
erupt
escape
essay
essence
estate
eternal
ethics
evidence
evil
evoke
evolve
exact
example
excess
exchange
excite
exclude
excuse
execute
exercise
exhaust
exhibit
exile
exist
exit
exotic
expand
expect
expire
explain
expose
express
extend
extra
eye
eyebrow
fabric
face
faculty
fade
faint
faith
fall
false
fame
family
famous
fan
fancy
fantasy
farm
fashion
fat
fatal
father
fatigue
fault
favorite
feature
february
federal
fee
feed
feel
female
fence
festival
fetch
fever
few
fiber
fiction
field
figure
file
film
filter
final
find
fine
finger
finish
fire
firm
first
fiscal
fish
fit
fitness
fix
flag
flame
flash
flat
flavor
flee
flight
flip
float
flock
floor
flower
fluid
flush
fly
foam
focus
fog
foil
fold
follow
food
foot
force
forest
forget
fork
fortune
forum
forward
fossil
foster
found
fox
fragile
frame
frequent
fresh
friend
fringe
frog
front
frost
frown
frozen
fruit
fuel
fun
funny
furnace
fury
future
gadget
gain
galaxy
gallery
game
gap
garage
garbage
garden
garlic
garment
gas
gasp
gate
gather
gauge
gaze
general
genius
genre
gentle
genuine
gesture
ghost
giant
gift
giggle
ginger
giraffe
girl
give
glad
glance
glare
glass
glide
glimpse
globe
gloom
glory
glove
glow
glue
goat
goddess
gold
good
goose
gorilla
gospel
gossip
govern
gown
grab
grace
grain
grant
grape
grass
gravity
great
green
grid
grief
grit
grocery
group
grow
grunt
guard
guess
guide
guilt
guitar
gun
gym
habit
hair
half
hammer
hamster
hand
happy
harbor
hard
harsh
harvest
hat
have
hawk
hazard
head
health
heart
heavy
hedgehog
height
hello
helmet
help
hen
hero
hidden
high
hill
hint
hip
hire
history
hobby
hockey
hold
hole
holiday
hollow
home
honey
hood
hope
horn
horror
horse
hospital
host
hotel
hour
hover
hub
huge
human
humble
humor
hundred
hungry
hunt
hurdle
hurry
hurt
husband
hybrid
ice
icon
idea
identify
idle
ignore
ill
illegal
illness
image
imitate
immense
immune
impact
impose
improve
impulse
inch
include
income
increase
index
indicate
indoor
industry
infant
inflict
inform
inhale
inherit
initial
inject
injury
inmate
inner
innocent
input
inquiry
insane
insect
inside
inspire
install
intact
interest
into
invest
invite
involve
iron
island
isolate
issue
item
ivory
jacket
jaguar
jar
jazz
jealous
jeans
jelly
jewel
job
join
joke
journey
joy
judge
juice
jump
jungle
junior
junk
just
kangaroo
keen
keep
ketchup
key
kick
kid
kidney
kind
kingdom
kiss
kit
kitchen
kite
kitten
kiwi
knee
knife
knock
know
lab
label
labor
ladder
lady
lake
lamp
language
laptop
large
later
latin
laugh
laundry
lava
law
lawn
lawsuit
layer
lazy
leader
leaf
learn
leave
lecture
left
leg
legal
legend
leisure
lemon
lend
length
lens
leopard
lesson
letter
level
liar
liberty
library
license
life
lift
light
like
limb
limit
link
lion
liquid
list
little
live
lizard
load
loan
lobster
local
lock
logic
lonely
long
loop
lottery
loud
lounge
love
loyal
lucky
luggage
lumber
lunar
lunch
luxury
lyrics
machine
mad
magic
magnet
maid
mail
main
major
make
mammal
man
manage
mandate
mango
mansion
manual
maple
marble
march
margin
marine
market
marriage
mask
mass
master
match
material
math
matrix
matter
maximum
maze
meadow
mean
measure
meat
mechanic
medal
media
melody
melt
member
memory
mention
menu
mercy
merge
merit
merry
mesh
message
metal
method
middle
midnight
milk
million
mimic
mind
minimum
minor
minute
miracle
mirror
misery
miss
mistake
mix
mixed
mixture
mobile
model
modify
mom
moment
monitor
monkey
monster
month
moon
moral
more
morning
mosquito
mother
motion
motor
mountain
mouse
move
movie
much
muffin
mule
multiply
muscle
museum
mushroom
music
must
mutual
myself
mystery
myth
naive
name
napkin
narrow
nasty
nation
nature
near
neck
need
negative
neglect
neither
nephew
nerve
nest
net
network
neutral
never
news
next
nice
night
noble
noise
nominee
noodle
normal
north
nose
notable
note
nothing
notice
novel
now
nuclear
number
nurse
nut
oak
obey
object
oblige
obscure
observe
obtain
obvious
occur
ocean
october
odor
off
offer
office
often
oil
okay
old
olive
olympic
omit
once
one
onion
online
only
open
opera
opinion
oppose
option
orange
orbit
orchard
order
ordinary
organ
orient
original
orphan
ostrich
other
outdoor
outer
output
outside
oval
oven
over
own
owner
oxygen
oyster
ozone
pact
paddle
page
pair
palace
palm
panda
panel
panic
panther
paper
parade
parent
park
parrot
party
pass
patch
path
patient
patrol
pattern
pause
pave
payment
peace
peanut
pear
peasant
pelican
pen
penalty
pencil
people
pepper
perfect
permit
person
pet
phone
photo
phrase
physical
piano
picnic
picture
piece
pig
pigeon
pill
pilot
pink
pioneer
pipe
pistol
pitch
pizza
place
planet
plastic
plate
play
please
pledge
pluck
plug
plunge
poem
poet
point
polar
pole
police
pond
pony
pool
popular
portion
position
possible
post
potato
pottery
poverty
powder
power
practice
praise
predict
prefer
prepare
present
pretty
prevent
price
pride
primary
print
priority
prison
private
prize
problem
process
produce
profit
program
project
promote
proof
property
prosper
protect
proud
provide
public
pudding
pull
pulp
pulse
pumpkin
punch
pupil
puppy
purchase
purity
purpose
purse
push
put
puzzle
pyramid
quality
quantum
quarter
question
quick
quit
quiz
quote
rabbit
raccoon
race
rack
radar
radio
rail
rain
raise
rally
ramp
ranch
random
range
rapid
rare
rate
rather
raven
raw
razor
ready
real
reason
rebel
rebuild
recall
receive
recipe
record
recycle
reduce
reflect
reform
refuse
region
regret
regular
reject
relax
release
relief
rely
remain
remember
remind
remove
render
renew
rent
reopen
repair
repeat
replace
report
require
rescue
resemble
resist
resource
response
result
retire
retreat
return
reunion
reveal
review
reward
rhythm
rib
ribbon
rice
rich
ride
ridge
rifle
right
rigid
ring
riot
ripple
risk
ritual
rival
river
road
roast
robot
robust
rocket
romance
roof
rookie
room
rose
rotate
rough
round
route
royal
rubber
rude
rug
rule
run
runway
rural
sad
saddle
sadness
safe
sail
salad
salmon
salon
salt
salute
same
sample
sand
satisfy
satoshi
sauce
sausage
save
say
scale
scan
scare
scatter
scene
scheme
school
science
scissors
scorpion
scout
scrap
screen
script
scrub
sea
search
season
seat
second
secret
section
security
seed
seek
segment
select
sell
seminar
senior
sense
sentence
series
service
session
settle
setup
seven
shadow
shaft
shallow
share
shed
shell
sheriff
shield
shift
shine
ship
shiver
shock
shoe
shoot
shop
short
shoulder
shove
shrimp
shrug
shuffle
shy
sibling
sick
side
siege
sight
sign
silent
silk
silly
silver
similar
simple
since
sing
siren
sister
situate
six
size
skate
sketch
ski
skill
skin
skirt
skull
slab
slam
sleep
slender
slice
slide
slight
slim
slogan
slot
slow
slush
small
smart
smile
smoke
smooth
snack
snake
snap
sniff
snow
soap
soccer
social
sock
soda
soft
solar
soldier
solid
solution
solve
someone
song
soon
sorry
sort
soul
sound
soup
source
south
space
spare
spatial
spawn
speak
special
speed
spell
spend
sphere
spice
spider
spike
spin
spirit
split
spoil
sponsor
spoon
sport
spot
spray
spread
spring
spy
square
squeeze
squirrel
stable
stadium
staff
stage
stairs
stamp
stand
start
state
stay
steak
steel
stem
step
stereo
stick
still
sting
stock
stomach
stone
stool
story
stove
strategy
street
strike
strong
struggle
student
stuff
stumble
style
subject
submit
subway
success
such
sudden
suffer
sugar
suggest
suit
summer
sun
sunny
sunset
super
supply
supreme
sure
surface
surge
surprise
surround
survey
suspect
sustain
swallow
swamp
swap
swarm
swear
sweet
swift
swim
swing
switch
sword
symbol
symptom
syrup
system
table
tackle
tag
tail
talent
talk
tank
tape
target
task
taste
tattoo
taxi
teach
team
tell
ten
tenant
tennis
tent
term
test
text
thank
that
theme
then
theory
there
they
thing
this
thought
three
thrive
throw
thumb
thunder
ticket
tide
tiger
tilt
timber
time
tiny
tip
tired
tissue
title
toast
tobacco
today
toddler
toe
together
toilet
token
tomato
tomorrow
tone
tongue
tonight
tool
tooth
top
topic
topple
torch
tornado
tortoise
toss
total
tourist
toward
tower
town
toy
track
trade
traffic
tragic
train
transfer
trap
trash
travel
tray
treat
tree
trend
trial
tribe
trick
trigger
trim
trip
trophy
trouble
truck
true
truly
trumpet
trust
truth
try
tube
tuition
tumble
tuna
tunnel
turkey
turn
turtle
twelve
twenty
twice
twin
twist
two
type
typical
ugly
umbrella
unable
unaware
uncle
uncover
under
undo
unfair
unfold
unhappy
uniform
unique
unit
universe
unknown
unlock
until
unusual
unveil
update
upgrade
uphold
upon
upper
upset
urban
urge
usage
use
used
useful
useless
usual
utility
vacant
vacuum
vague
valid
valley
valve
van
vanish
vapor
various
vast
vault
vehicle
velvet
vendor
venture
venue
verb
verify
version
very
vessel
veteran
viable
vibrant
vicious
victory
video
view
village
vintage
violin
virtual
virus
visa
visit
visual
vital
vivid
vocal
voice
void
volcano
volume
vote
voyage
wage
wagon
wait
walk
wall
walnut
want
warfare
warm
warrior
wash
wasp
waste
water
wave
way
wealth
weapon
wear
weasel
weather
web
wedding
weekend
weird
welcome
west
wet
whale
what
wheat
wheel
when
where
whip
whisper
wide
width
wife
wild
will
win
window
wine
wing
wink
winner
winter
wire
wisdom
wise
wish
witness
wolf
woman
wonder
wood
wool
word
work
world
worry
worth
wrap
wreck
wrestle
wrist
write
wrong
yard
year
yellow
you
young
youth
zebra
zero
zone
zoo`.split("\n");

  // node_modules/@noble/hashes/pbkdf2.js
  function pbkdf2Init(hash2, _password, _salt, _opts) {
    ahash(hash2);
    const opts = checkOpts({ dkLen: 32, asyncTick: 10 }, _opts);
    const { c, dkLen, asyncTick } = opts;
    anumber(c, "c");
    anumber(dkLen, "dkLen");
    anumber(asyncTick, "asyncTick");
    if (c < 1)
      throw new Error("iterations (c) must be >= 1");
    const password = kdfInputToBytes(_password, "password");
    const salt = kdfInputToBytes(_salt, "salt");
    const DK = new Uint8Array(dkLen);
    const PRF = hmac.create(hash2, password);
    const PRFSalt = PRF._cloneInto().update(salt);
    return { c, dkLen, asyncTick, DK, PRF, PRFSalt };
  }
  function pbkdf2Output(PRF, PRFSalt, DK, prfW, u) {
    PRF.destroy();
    PRFSalt.destroy();
    if (prfW)
      prfW.destroy();
    clean(u);
    return DK;
  }
  function pbkdf2(hash2, password, salt, opts) {
    const { c, dkLen, DK, PRF, PRFSalt } = pbkdf2Init(hash2, password, salt, opts);
    let prfW;
    const arr = new Uint8Array(4);
    const view = createView(arr);
    const u = new Uint8Array(PRF.outputLen);
    for (let ti = 1, pos = 0; pos < dkLen; ti++, pos += PRF.outputLen) {
      const Ti = DK.subarray(pos, pos + PRF.outputLen);
      view.setInt32(0, ti, false);
      (prfW = PRFSalt._cloneInto(prfW)).update(arr).digestInto(u);
      Ti.set(u.subarray(0, Ti.length));
      for (let ui = 1; ui < c; ui++) {
        PRF._cloneInto(prfW).update(u).digestInto(u);
        for (let i4 = 0; i4 < Ti.length; i4++)
          Ti[i4] ^= u[i4];
      }
    }
    return pbkdf2Output(PRF, PRFSalt, DK, prfW, u);
  }

  // node_modules/@scure/bip39/index.js
  var isJapanese = (wordlist2) => wordlist2[0] === "\u3042\u3044\u3053\u304F\u3057\u3093";
  function nfkd(str) {
    if (typeof str !== "string")
      throw new TypeError("invalid mnemonic type: " + typeof str);
    return str.normalize("NFKD");
  }
  function normalize(str) {
    const norm = nfkd(str);
    const words = norm.split(" ");
    if (![12, 15, 18, 21, 24].includes(words.length))
      throw new Error("Invalid mnemonic");
    return { nfkd: norm, words };
  }
  function aentropy(ent) {
    abytes(ent);
    if (![16, 20, 24, 28, 32].includes(ent.length))
      throw new Error("invalid entropy length");
  }
  function generateMnemonic(wordlist2, strength = 128) {
    anumber(strength);
    if (strength % 32 !== 0 || strength > 256)
      throw new TypeError("Invalid entropy");
    return entropyToMnemonic(randomBytes(strength / 8), wordlist2);
  }
  var calcChecksum = (entropy) => {
    const bitsLeft = 8 - entropy.length / 4;
    return new Uint8Array([sha256(entropy)[0] >> bitsLeft << bitsLeft]);
  };
  function getCoder(wordlist2) {
    if (!Array.isArray(wordlist2) || wordlist2.length !== 2048 || typeof wordlist2[0] !== "string")
      throw new Error("Wordlist: expected array of 2048 strings");
    wordlist2.forEach((i4) => {
      if (typeof i4 !== "string")
        throw new Error("wordlist: non-string element: " + i4);
    });
    return utils.chain(utils.checksum(1, calcChecksum), utils.radix2(11, true), utils.alphabet(wordlist2));
  }
  function mnemonicToEntropy(mnemonic, wordlist2) {
    const { words } = normalize(mnemonic);
    const entropy = getCoder(wordlist2).decode(words);
    aentropy(entropy);
    return entropy;
  }
  function entropyToMnemonic(entropy, wordlist2) {
    aentropy(entropy);
    const words = getCoder(wordlist2).encode(entropy);
    return words.join(isJapanese(wordlist2) ? "\u3000" : " ");
  }
  function validateMnemonic(mnemonic, wordlist2) {
    try {
      mnemonicToEntropy(mnemonic, wordlist2);
    } catch (e) {
      return false;
    }
    return true;
  }
  var psalt = (passphrase) => nfkd("mnemonic" + passphrase);
  function mnemonicToSeedSync(mnemonic, passphrase = "") {
    return pbkdf2(sha512, normalize(mnemonic).nfkd, psalt(passphrase), { c: 2048, dkLen: 64 });
  }

  // node_modules/@noble/hashes/legacy.js
  var Rho160 = /* @__PURE__ */ Uint8Array.from([
    7,
    4,
    13,
    1,
    10,
    6,
    15,
    3,
    12,
    0,
    9,
    5,
    2,
    14,
    11,
    8
  ]);
  var Id160 = /* @__PURE__ */ (() => Uint8Array.from(new Array(16).fill(0).map((_, i4) => i4)))();
  var Pi160 = /* @__PURE__ */ (() => Id160.map((i4) => (9 * i4 + 5) % 16))();
  var idxLR = /* @__PURE__ */ (() => {
    const L2 = [Id160];
    const R = [Pi160];
    const res = [L2, R];
    for (let i4 = 0; i4 < 4; i4++)
      for (let j of res)
        j.push(j[i4].map((k) => Rho160[k]));
    return res;
  })();
  var idxL = /* @__PURE__ */ (() => idxLR[0])();
  var idxR = /* @__PURE__ */ (() => idxLR[1])();
  var shifts160 = /* @__PURE__ */ [
    [11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8],
    [12, 13, 11, 15, 6, 9, 9, 7, 12, 15, 11, 13, 7, 8, 7, 7],
    [13, 15, 14, 11, 7, 7, 6, 8, 13, 14, 13, 12, 5, 5, 6, 9],
    [14, 11, 12, 14, 8, 6, 5, 5, 15, 12, 15, 14, 9, 9, 8, 6],
    [15, 12, 13, 13, 9, 5, 8, 6, 14, 11, 12, 11, 8, 6, 5, 5]
  ].map((i4) => Uint8Array.from(i4));
  var shiftsL160 = /* @__PURE__ */ idxL.map((idx3, i4) => idx3.map((j) => shifts160[i4][j]));
  var shiftsR160 = /* @__PURE__ */ idxR.map((idx3, i4) => idx3.map((j) => shifts160[i4][j]));
  var Kl160 = /* @__PURE__ */ Uint32Array.from([
    0,
    1518500249,
    1859775393,
    2400959708,
    2840853838
  ]);
  var Kr160 = /* @__PURE__ */ Uint32Array.from([
    1352829926,
    1548603684,
    1836072691,
    2053994217,
    0
  ]);
  function ripemd_f(group, x, y, z) {
    if (group === 0)
      return x ^ y ^ z;
    if (group === 1)
      return x & y | ~x & z;
    if (group === 2)
      return (x | ~y) ^ z;
    if (group === 3)
      return x & z | y & ~z;
    return x ^ (y | ~z);
  }
  var BUF_160 = /* @__PURE__ */ new Uint32Array(16);
  var _RIPEMD160 = class extends HashMD {
    h0 = 1732584193 | 0;
    h1 = 4023233417 | 0;
    h2 = 2562383102 | 0;
    h3 = 271733878 | 0;
    h4 = 3285377520 | 0;
    constructor() {
      super(64, 20, 8, true);
    }
    get() {
      const { h0, h1, h2, h3, h4 } = this;
      return [h0, h1, h2, h3, h4];
    }
    set(h0, h1, h2, h3, h4) {
      this.h0 = h0 | 0;
      this.h1 = h1 | 0;
      this.h2 = h2 | 0;
      this.h3 = h3 | 0;
      this.h4 = h4 | 0;
    }
    process(view, offset) {
      for (let i4 = 0; i4 < 16; i4++, offset += 4)
        BUF_160[i4] = view.getUint32(offset, true);
      let al = this.h0 | 0, ar = al, bl = this.h1 | 0, br = bl, cl = this.h2 | 0, cr = cl, dl = this.h3 | 0, dr = dl, el = this.h4 | 0, er = el;
      for (let group = 0; group < 5; group++) {
        const rGroup = 4 - group;
        const hbl = Kl160[group], hbr = Kr160[group];
        const rl = idxL[group], rr = idxR[group];
        const sl = shiftsL160[group], sr = shiftsR160[group];
        for (let i4 = 0; i4 < 16; i4++) {
          const tl = rotl(al + ripemd_f(group, bl, cl, dl) + BUF_160[rl[i4]] + hbl, sl[i4]) + el | 0;
          al = el, el = dl, dl = rotl(cl, 10) | 0, cl = bl, bl = tl;
        }
        for (let i4 = 0; i4 < 16; i4++) {
          const tr = rotl(ar + ripemd_f(rGroup, br, cr, dr) + BUF_160[rr[i4]] + hbr, sr[i4]) + er | 0;
          ar = er, er = dr, dr = rotl(cr, 10) | 0, cr = br, br = tr;
        }
      }
      this.set(this.h1 + cl + dr | 0, this.h2 + dl + er | 0, this.h3 + el + ar | 0, this.h4 + al + br | 0, this.h0 + bl + cr | 0);
    }
    roundClean() {
      clean(BUF_160);
    }
    destroy() {
      this.destroyed = true;
      clean(this.buffer);
      this.set(0, 0, 0, 0, 0);
    }
  };
  var ripemd160 = /* @__PURE__ */ createHasher(() => new _RIPEMD160());

  // node_modules/@scure/bip32/index.js
  var Point = secp256k1.Point;
  var { Fn } = Point;
  var base58check = createBase58check(sha256);
  var MASTER_SECRET = Uint8Array.from("Bitcoin seed".split(""), (char) => char.charCodeAt(0));
  var BITCOIN_VERSIONS = { private: 76066276, public: 76067358 };
  var HARDENED_OFFSET = 2147483648;
  var hash160 = (data) => ripemd160(sha256(data));
  var fromU32 = (data) => createView(data).getUint32(0, false);
  var toU32 = (n) => {
    if (!Number.isSafeInteger(n) || n < 0 || n > 2 ** 32 - 1) {
      throw new Error("invalid number, should be from 0 to 2**32-1, got " + n);
    }
    const buf = new Uint8Array(4);
    createView(buf).setUint32(0, n, false);
    return buf;
  };
  var HDKey = class _HDKey {
    get fingerprint() {
      if (!this.pubHash) {
        throw new Error("No publicKey set!");
      }
      return fromU32(this.pubHash);
    }
    get identifier() {
      return this.pubHash;
    }
    get pubKeyHash() {
      return this.pubHash;
    }
    get privateKey() {
      return this._privateKey || null;
    }
    get publicKey() {
      return this._publicKey || null;
    }
    get privateExtendedKey() {
      const priv = this._privateKey;
      if (!priv) {
        throw new Error("No private key");
      }
      return base58check.encode(this.serialize(this.versions.private, concatBytes(Uint8Array.of(0), priv)));
    }
    get publicExtendedKey() {
      if (!this._publicKey) {
        throw new Error("No public key");
      }
      return base58check.encode(this.serialize(this.versions.public, this._publicKey));
    }
    static fromMasterSeed(seed, versions = BITCOIN_VERSIONS) {
      abytes(seed);
      if (8 * seed.length < 128 || 8 * seed.length > 512) {
        throw new Error("HDKey: seed length must be between 128 and 512 bits; 256 bits is advised, got " + seed.length);
      }
      const I = hmac(sha512, MASTER_SECRET, seed);
      const privateKey = I.slice(0, 32);
      const chainCode = I.slice(32);
      return new _HDKey({ versions, chainCode, privateKey });
    }
    static fromExtendedKey(base58key, versions = BITCOIN_VERSIONS) {
      const keyBuffer = base58check.decode(base58key);
      const keyView = createView(keyBuffer);
      const version = keyView.getUint32(0, false);
      const opt = {
        versions,
        depth: keyBuffer[4],
        parentFingerprint: keyView.getUint32(5, false),
        index: keyView.getUint32(9, false),
        chainCode: keyBuffer.slice(13, 45)
      };
      const key = keyBuffer.slice(45);
      const isPriv = key[0] === 0;
      if (version !== versions[isPriv ? "private" : "public"]) {
        throw new Error("Version mismatch");
      }
      if (isPriv) {
        return new _HDKey({ ...opt, privateKey: key.slice(1) });
      } else {
        return new _HDKey({ ...opt, publicKey: key });
      }
    }
    static fromJSON(json) {
      return _HDKey.fromExtendedKey(json.xpriv);
    }
    versions;
    depth = 0;
    index = 0;
    chainCode = null;
    parentFingerprint = 0;
    _privateKey;
    _publicKey;
    pubHash;
    constructor(opt) {
      if (!opt || typeof opt !== "object") {
        throw new Error("HDKey.constructor must not be called directly");
      }
      this.versions = opt.versions || BITCOIN_VERSIONS;
      this.depth = opt.depth || 0;
      this.chainCode = opt.chainCode || null;
      this.index = opt.index || 0;
      this.parentFingerprint = opt.parentFingerprint || 0;
      if (!this.depth) {
        if (this.parentFingerprint || this.index) {
          throw new Error("HDKey: zero depth with non-zero index/parent fingerprint");
        }
      }
      if (this.depth > 255) {
        throw new Error("HDKey: depth exceeds the serializable value 255");
      }
      if (opt.publicKey && opt.privateKey) {
        throw new Error("HDKey: publicKey and privateKey at same time.");
      }
      if (opt.privateKey) {
        if (!secp256k1.utils.isValidSecretKey(opt.privateKey))
          throw new Error("Invalid private key");
        this._privateKey = opt.privateKey;
        this._publicKey = secp256k1.getPublicKey(opt.privateKey, true);
      } else if (opt.publicKey) {
        this._publicKey = Point.fromBytes(opt.publicKey).toBytes(true);
      } else {
        throw new Error("HDKey: no public or private key provided");
      }
      this.pubHash = hash160(this._publicKey);
    }
    derive(path) {
      if (!/^[mM]'?/.test(path)) {
        throw new Error('Path must start with "m" or "M"');
      }
      if (/^[mM]'?$/.test(path)) {
        return this;
      }
      const parts = path.replace(/^[mM]'?\//, "").split("/");
      let child = this;
      for (const c of parts) {
        const m = /^(\d+)('?)$/.exec(c);
        const m1 = m && m[1];
        if (!m || m.length !== 3 || typeof m1 !== "string")
          throw new Error("invalid child index: " + c);
        let idx3 = +m1;
        if (!Number.isSafeInteger(idx3) || idx3 >= HARDENED_OFFSET) {
          throw new Error("Invalid index");
        }
        if (m[2] === "'") {
          idx3 += HARDENED_OFFSET;
        }
        child = child.deriveChild(idx3);
      }
      return child;
    }
    deriveChild(index) {
      if (!this._publicKey || !this.chainCode) {
        throw new Error("No publicKey or chainCode set");
      }
      let data = toU32(index);
      if (index >= HARDENED_OFFSET) {
        const priv = this._privateKey;
        if (!priv) {
          throw new Error("Could not derive hardened child key");
        }
        data = concatBytes(Uint8Array.of(0), priv, data);
      } else {
        data = concatBytes(this._publicKey, data);
      }
      const I = hmac(sha512, this.chainCode, data);
      const childTweak = I.slice(0, 32);
      const chainCode = I.slice(32);
      if (!secp256k1.utils.isValidSecretKey(childTweak)) {
        throw new Error("Tweak bigger than curve order");
      }
      const opt = {
        versions: this.versions,
        chainCode,
        depth: this.depth + 1,
        parentFingerprint: this.fingerprint,
        index
      };
      const ctweak = Fn.fromBytes(childTweak);
      try {
        if (this._privateKey) {
          const added = Fn.create(Fn.fromBytes(this._privateKey) + ctweak);
          if (!Fn.isValidNot0(added)) {
            throw new Error("The tweak was out of range or the resulted private key is invalid");
          }
          opt.privateKey = Fn.toBytes(added);
        } else {
          const added = Point.fromBytes(this._publicKey).add(Point.BASE.multiply(ctweak));
          if (added.equals(Point.ZERO)) {
            throw new Error("The tweak was equal to negative P, which made the result key invalid");
          }
          opt.publicKey = added.toBytes(true);
        }
        return new _HDKey(opt);
      } catch (err) {
        return this.deriveChild(index + 1);
      }
    }
    sign(hash2) {
      if (!this._privateKey) {
        throw new Error("No privateKey set!");
      }
      abytes(hash2, 32);
      return secp256k1.sign(hash2, this._privateKey, { prehash: false });
    }
    verify(hash2, signature) {
      abytes(hash2, 32);
      abytes(signature, 64);
      if (!this._publicKey) {
        throw new Error("No publicKey set!");
      }
      return secp256k1.verify(signature, hash2, this._publicKey, { prehash: false });
    }
    wipePrivateData() {
      if (this._privateKey) {
        this._privateKey.fill(0);
        this._privateKey = void 0;
      }
      return this;
    }
    toJSON() {
      return {
        xpriv: this.privateExtendedKey,
        xpub: this.publicExtendedKey
      };
    }
    serialize(version, key) {
      if (!this.chainCode) {
        throw new Error("No chainCode set");
      }
      abytes(key, 33);
      return concatBytes(toU32(version), new Uint8Array([this.depth]), toU32(this.parentFingerprint), toU32(this.index), this.chainCode, key);
    }
  };

  // node_modules/nostr-tools/lib/esm/nip06.js
  var DERIVATION_PATH = `m/44'/1237'`;
  function privateKeyFromSeedWords(mnemonic, passphrase, accountIndex = 0) {
    let root = HDKey.fromMasterSeed(mnemonicToSeedSync(mnemonic, passphrase));
    let privateKey = root.derive(`${DERIVATION_PATH}/${accountIndex}'/0/0`).privateKey;
    if (!privateKey)
      throw new Error("could not derive private key");
    return privateKey;
  }
  function generateSeedWords() {
    return generateMnemonic(wordlist);
  }
  function validateWords(words) {
    return validateMnemonic(words, wordlist);
  }

  // src/store.js
  var store_exports = {};
  __export(store_exports, {
    bulk: () => bulk,
    contactDel: () => contactDel,
    contactGet: () => contactGet,
    contactPut: () => contactPut,
    contactsAll: () => contactsAll,
    getSettings: () => getSettings,
    metaGet: () => metaGet,
    metaSet: () => metaSet,
    msgAdd: () => msgAdd,
    msgCount: () => msgCount,
    msgDel: () => msgDel,
    msgGet: () => msgGet,
    msgPut: () => msgPut,
    msgsAll: () => msgsAll,
    msgsDelFor: () => msgsDelFor,
    setSettings: () => setSettings,
    unreadTotal: () => unreadTotal,
    wipeAll: () => wipeAll
  });
  var dbp;
  function db() {
    if (!dbp) dbp = new Promise((res, rej) => {
      const r = indexedDB.open("transmit", 1);
      r.onupgradeneeded = () => {
        const d = r.result;
        d.createObjectStore("meta");
        d.createObjectStore("contacts", { keyPath: "pk" });
        d.createObjectStore("msgs", { keyPath: "id" }).createIndex("pk", "pk");
      };
      r.onsuccess = () => res(r.result);
      r.onerror = () => rej(r.error);
    });
    return dbp;
  }
  async function run(store, mode, fn) {
    const d = await db();
    return new Promise((res, rej) => {
      const t = d.transaction(store, mode);
      const req = fn(t.objectStore(store));
      t.oncomplete = () => res(req ? req.result : void 0);
      t.onerror = t.onabort = () => rej(t.error);
    });
  }
  var wipeAll = () => Promise.all(["meta", "contacts", "msgs"].map((n) => run(n, "readwrite", (s) => s.clear())));
  var metaGet = (k) => run("meta", "readonly", (s) => s.get(k));
  var metaSet = (k, v) => run("meta", "readwrite", (s) => s.put(v, k));
  var contactsAll = () => run("contacts", "readonly", (s) => s.getAll());
  var contactGet = (pk) => run("contacts", "readonly", (s) => s.get(pk));
  var contactPut = (c) => run("contacts", "readwrite", (s) => s.put(c));
  var contactDel = (pk) => run("contacts", "readwrite", (s) => s.delete(pk));
  var msgsAll = () => run("msgs", "readonly", (s) => s.getAll());
  var msgPut = (m) => run("msgs", "readwrite", (s) => s.put(m));
  var msgDel = (id) => run("msgs", "readwrite", (s) => s.delete(id));
  async function msgAdd(m) {
    const d = await db();
    return new Promise((res) => {
      const t = d.transaction("msgs", "readwrite");
      const r = t.objectStore("msgs").add(m);
      r.onerror = (e) => {
        e.preventDefault();
        res(false);
      };
      t.oncomplete = () => res(true);
    });
  }
  async function msgsDelFor(pk) {
    const all2 = await msgsAll();
    await Promise.all(all2.filter((m) => m.pk === pk).map((m) => msgDel(m.id)));
  }
  async function unreadTotal() {
    const [cs, ms] = await Promise.all([contactsAll(), msgsAll()]);
    const read = new Map(cs.filter((c) => c.status === "known" && !c.muted).map((c) => [c.pk, c.read || 0]));
    return ms.filter((m) => !m.gone && m.dir === "in" && read.has(m.pk) && m.t > read.get(m.pk)).length;
  }
  async function getSettings() {
    const s = await metaGet("settings") || {};
    const o = { sweepMin: 10, sound: true, size: "m", skin: "sonar", font: "type", receipts: true, typing: true, dndUntil: 0, syncSelf: true, ...s };
    const SKIN_IDS = ["sonar", "phosphor", "ember", "helm", "mirage", "blackout", "frost", "aurora", "circuit", "cascade", "abyss", "graphite", "paper"];
    if (o.skin === "midnight") o.skin = "sonar";
    if (!SKIN_IDS.includes(o.skin)) o.skin = o.skin === "daylight" ? "paper" : "sonar";
    return o;
  }
  var setSettings = (s) => metaSet("settings", s);
  async function bulk(storeName, arr) {
    if (!arr.length) return;
    const d = await db();
    await new Promise((res, rej) => {
      const t = d.transaction(storeName, "readwrite"), st = t.objectStore(storeName);
      arr.forEach((x) => st.put(x));
      t.oncomplete = res;
      t.onerror = t.onabort = () => rej(t.error);
    });
  }
  var msgCount = () => run("msgs", "readonly", (s) => s.count());
  var msgGet = (id) => run("msgs", "readonly", (st) => st.get(id));

  // src/engine.js
  var RELAYS = ["wss://ovh-vps.tail006a20.ts.net:8443", "wss://relay.damus.io", "wss://nos.lol", "wss://relay.primal.net", "wss://relay.snort.social", "wss://relay.nostr.net"];
  var VOICE_MAX_B64 = 56e3;
  var VOICE_MAX_MS = 15e3;
  var ATT_MAX = 6e5;
  var ATT_CHUNK = 12e3;
  var IMG_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif"];
  var B64 = /^[A-Za-z0-9+/=]+$/;
  var AUDIO_RE = /^audio\/[a-z0-9.+-]+(;[a-z0-9=. -]+)?$/i;
  var DAY = 86400;
  var now2 = () => Math.floor(Date.now() / 1e3);
  var firstOk = (ps) => new Promise((res) => {
    let left = ps.length;
    if (!left) return res(false);
    for (const p of ps) Promise.resolve(p).then(() => res(true), () => {
    }).then(() => {
      if (--left === 0) res(false);
    });
  });
  var CODE_ALPHA = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ";
  var CODE_TTL = 86400;
  var makeCodeText = () => {
    const b = crypto.getRandomValues(new Uint8Array(8));
    let c = "";
    for (const x of b) c += CODE_ALPHA[x & 31];
    return c;
  };
  var fmtCode = (c) => String(c).slice(0, 4) + "-" + String(c).slice(4, 8);
  var normCode = (s) => String(s || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
  var validCode = (c) => /^[2-9A-HJ-NP-Z]{8}$/.test(c);
  var codeKey = async (code, salt) => {
    const k = await crypto.subtle.importKey("raw", new TextEncoder().encode(code), "PBKDF2", false, ["deriveBits"]);
    return bytesToHex(new Uint8Array(await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: new TextEncoder().encode(salt), iterations: 1e5 }, k, 256)));
  };
  var codeHash = (code) => codeKey(code, "transmit-code-v1");
  var codeProof = (code) => codeKey(code, "transmit-use-v1");
  var wrapEvent = (tpl, sk, toPk, alert = false) => {
    const seal = createSeal(createRumor(tpl, sk), sk, toPk), rk = generateSecretKey();
    return finalizeEvent({ kind: 1059, content: encrypt2(JSON.stringify(seal), getConversationKey2(rk, toPk)), created_at: now2() - Math.floor(Math.random() * 180), tags: alert ? [["p", toPk], ["t", "m"]] : [["p", toPk]] }, rk);
  };
  var npubOf = (pk) => npubEncode(pk);
  function parseAddress(s) {
    s = (s || "").trim();
    try {
      if (s.startsWith("npub")) return decode(s).data;
      if (/^[0-9a-f]{64}$/i.test(s)) return s.toLowerCase();
    } catch (e) {
    }
    return null;
  }
  function newWords() {
    return generateSeedWords();
  }
  var Engine = class extends EventTarget {
    constructor() {
      super();
      this.pool = null;
      this.sub = null;
      this.seen = /* @__PURE__ */ new Set();
      this.sk = null;
      this.pk = null;
    }
    async load() {
      const id = await metaGet("id");
      if (!id) return false;
      this.setKey(hexToBytes(id.sk), id.words);
      return true;
    }
    setKey(sk, words) {
      this.sk = sk;
      this.pk = getPublicKey(sk);
      this.npub = npubOf(this.pk);
      this.words = words;
      metaSet("acct", this.npub).catch(() => {
      });
    }
    // remembered so backup files can say whose they are
    async activate(words) {
      words = words.trim().toLowerCase().replace(/\s+/g, " ");
      if (!validateWords(words)) throw new Error("Those words are not valid.");
      const sk = privateKeyFromSeedWords(words);
      await metaSet("id", { sk: bytesToHex(sk), words });
      this.setKey(sk, words);
    }
    getPool() {
      return this.pool || (this.pool = new SimplePool({ enablePing: true, enableReconnect: true }));
    }
    relayStatus() {
      const out = {};
      try {
        const live = /* @__PURE__ */ new Set();
        for (const [u, r] of this.pool?.relays || []) if (r.connected) live.add(u.replace(/\/+$/, ""));
        for (const u of RELAYS) out[u] = live.has(u);
      } catch (e) {
      }
      return out;
    }
    // one subscription on the given relays; the live feed is one of these, and a repair adds another for any relay that was down
    async listen(urls2) {
      const last = await metaGet("lastSync") || now2() - 3 * DAY;
      const since = Math.max(now2() - 14 * DAY, last - 3 * DAY);
      return this.getPool().subscribeMany(urls2, { kinds: [1059, 21059], "#p": [this.pk], since }, {
        onevent: (ev) => this.ingest(ev),
        oneose: () => this.dispatchEvent(new Event("eose"))
      });
    }
    async start() {
      if (this.sub) return;
      const s = await this.listen(RELAYS);
      this.subs = [s];
      this.sub = { close: () => {
        for (const x of this.subs || []) {
          try {
            x.close();
          } catch (e) {
          }
        }
        this.subs = [];
      } };
      this.syncTimer = setInterval(() => metaSet("lastSync", now2()), 3e4);
    }
    // phones and sleeping computers lose connections. Never disturb the links that still work: if NONE work, rebuild everything; if only some are down, add a listener on just those.
    async revive() {
      if (!this.pk || this._reviving) return false;
      const st = this.relayStatus(), down = RELAYS.filter((u) => !st[u]);
      if (!down.length) return false;
      this._reviving = true;
      try {
        if (!this.sub || down.length === RELAYS.length) {
          await this.stop();
          await this.start();
        } else this.subs.push(await this.listen(down));
        return true;
      } finally {
        this._reviving = false;
      }
    }
    async stop() {
      if (this.sub) {
        this.sub.close();
        this.sub = null;
      }
      clearInterval(this.syncTimer);
      await metaSet("lastSync", now2());
      if (this.pool) {
        this.pool.close(RELAYS);
        this.pool = null;
      }
    }
    // one-shot catch-up used by the background timer
    async sweep() {
      const own = true, pool = new SimplePool();
      const last = await metaGet("lastSync") || now2() - 3 * DAY;
      const since = Math.max(now2() - 14 * DAY, last - 3 * DAY);
      let evs = [];
      try {
        evs = await pool.querySync(RELAYS, { kinds: [1059], "#p": [this.pk], since }, { maxWait: 8e3 });
      } catch (e) {
      }
      let n = 0;
      for (const ev of evs) if (await this.ingest(ev)) n++;
      if (own) pool.close(RELAYS);
      await metaSet("lastSync", now2());
      return n;
    }
    // 1059 = normal sealed message (relays keep it); 21059 = the same thing but ephemeral (relays do not keep it): used for "typing"
    unwrap(wrap) {
      if (wrap.kind === 1059) return unwrapEvent(wrap, this.sk);
      if (wrap.kind !== 21059) throw new Error("unknown wrap");
      const seal = JSON.parse(decrypt2(wrap.content, getConversationKey2(this.sk, wrap.pubkey)));
      if (seal.kind !== 13 || !verifyEvent(seal)) throw new Error("bad seal");
      const rumor = JSON.parse(decrypt2(seal.content, getConversationKey2(this.sk, seal.pubkey)));
      if (rumor.pubkey !== seal.pubkey) throw new Error("sender mismatch");
      return rumor;
    }
    wrapEphemeral(tpl, toPk) {
      const rumor = createRumor(tpl, this.sk), seal = createSeal(rumor, this.sk, toPk), rk = generateSecretKey();
      return finalizeEvent({ kind: 21059, content: encrypt2(JSON.stringify(seal), getConversationKey2(rk, toPk)), created_at: now2(), tags: [["p", toPk]] }, rk);
    }
    // incoming events are handled strictly one after another: handled in parallel, two events about the same person can each read the record, change it and save it, and the later save wipes out the earlier one
    ingest(wrap) {
      this.inq = (this.inq || Promise.resolve()).then(() => this.ingestOne(wrap)).catch(() => null);
      return this.inq;
    }
    async ingestOne(wrap) {
      if (this.seen.has(wrap.id)) return null;
      this.seen.add(wrap.id);
      let r;
      try {
        r = this.unwrap(wrap);
      } catch (e) {
        return null;
      }
      if (r.kind !== 14) return null;
      if (r.tags.some((t) => t[0] === "g")) return this.ingestGroup(r, r.pubkey === this.pk);
      if (r.pubkey === this.pk) return this.ingestSelf(r);
      const from = r.pubkey, tag = (n) => r.tags.find((t) => t[0] === n);
      let c = await contactGet(from);
      if (c && c.status === "blocked") return null;
      if ((await metaGet("tomb") || {})[from] >= r.created_at) return null;
      const theirName = String(tag("name")?.[1] || "").slice(0, 40);
      const note = async () => {
        if (c && theirName && c.theirName !== theirName) {
          c.theirName = theirName;
          await contactPut(c);
        }
      };
      const changed = (extra = {}) => this.dispatchEvent(new CustomEvent("update", { detail: { pk: from, ...extra } }));
      if (tag("codeuse")) {
        const proof = String(tag("codeuse")[1] || ""), list = await metaGet("codes") || [], k = list.find((x) => x.p === proof && x.exp > now2());
        if (!k) return null;
        if (!c) c = { pk: from, name: theirName, status: "known", pin: false, ts: 0, read: 0, theirName };
        else if (c.status !== "known") {
          c.status = "known";
          if (!c.name) c.name = theirName;
        }
        if (theirName) c.theirName = theirName;
        await contactPut(c);
        try {
          await this.syncState(c);
        } catch (e) {
        }
        await metaSet("codes", list.filter((x) => x.h !== k.h));
        this.markCodeUsed(k.h).catch(() => {
        });
        if (k.team) {
          const t = await this.team();
          if (t && t.owner && t.tid === k.team.tid && !t.members.some((m2) => m2.k === from) && !t.reqs.some((x) => x.k === from)) {
            t.reqs.push({ k: from, n: theirName, at: now2() });
            await metaSet("team", t);
          }
        }
        this.dispatchEvent(new CustomEvent("codeused", { detail: { pk: from, h: k.h, team: k.team || null } }));
        changed();
        return null;
      }
      if (tag("game")) {
        if (!c || c.status !== "known" || (r.content || "").length > 4e3) return null;
        let msg;
        try {
          msg = JSON.parse(r.content);
        } catch (e) {
          return null;
        }
        this.dispatchEvent(new CustomEvent("game", { detail: { pk: from, gid: String(tag("game")[1]).slice(0, 32), msg, at: r.created_at } }));
        return null;
      }
      const ctl = ["typing", "talk", "receipt", "edit", "del", "react"].find((n) => tag(n));
      if (ctl) {
        if (!c || c.status !== "known") return null;
        if (ctl === "talk") {
          const [, id, seq, end] = tag("talk");
          this.dispatchEvent(new CustomEvent("talk", { detail: { pk: from, id, seq: +seq || 0, end: end === "1", mime: tag("mime")?.[1] || "", data: r.content || "" } }));
          return null;
        }
        await note();
        if (ctl === "typing") {
          this.dispatchEvent(new CustomEvent("typing", { detail: { pk: from } }));
          return null;
        }
        if (ctl === "receipt") {
          const [, state, ...ids] = tag("receipt"), rank = { sent: 1, delivered: 2, read: 3 };
          for (const id of ids.slice(0, 200)) {
            const m2 = await msgGet(id);
            if (m2 && m2.pk === from && m2.dir === "out" && rank[state] > (rank[m2.state] || 1)) {
              m2.state = state;
              await msgPut(m2);
            }
          }
          changed({ ids });
          return null;
        }
        const target = await msgGet(tag(ctl)[1]);
        if (!target || target.pk !== from) return null;
        if (ctl === "react") {
          target.rx = { ...target.rx || {} };
          const e = String(r.content || "").slice(0, 8);
          if (e) target.rx[from] = e;
          else delete target.rx[from];
          await msgPut(target);
          changed({ id: target.id });
          return null;
        }
        if (target.dir !== "in" || target.gone) return null;
        if (ctl === "edit" && !target.recalled && r.created_at > (target.editedAt || 0)) {
          target.text = String(r.content || "").slice(0, 4e3);
          target.editedAt = r.created_at;
          await msgPut(target);
        }
        if (ctl === "del") {
          target.recalled = true;
          target.text = "";
          target.audio = null;
          target.data = null;
          await msgPut(target);
        }
        changed({ id: target.id });
        return null;
      }
      if (tag("att")) {
        if (!c || c.status !== "known") return null;
        await note();
        return this.ingestAtt(r, from, "in", c, from);
      }
      let kind = "text", audio = null, mime = null, ms = 0;
      if (tag("t")?.[1] === "tx-page") kind = "page";
      else if (tag("voice")) {
        const v = tag("voice");
        if (!v[2] || v[2].length > VOICE_MAX_B64 * 1.2 || !/^audio\//.test(v[1] || "")) return null;
        kind = "voice";
        mime = v[1];
        audio = v[2];
        ms = Math.min(+v[3] || 0, VOICE_MAX_MS);
      }
      const re = r.tags.find((t) => t[0] === "e" && t[3] === "reply");
      const m = { id: r.id, pk: from, dir: "in", t: Math.min(r.created_at, now2()), kind, text: String(r.content || "").slice(0, 4e3), audio, mime, ms };
      if (re) m.replyTo = re[1];
      if (!c) {
        c = { pk: from, name: "", status: "unknown", pin: false, ts: 0, read: 0, theirName };
        await contactPut(c);
      }
      if (!await msgAdd(m)) return null;
      c.ts = Math.max(c.ts || 0, m.t);
      if (theirName) c.theirName = theirName;
      await contactPut(c);
      this.dispatchEvent(new CustomEvent("msg", { detail: { msg: m, contact: c } }));
      return m;
    }
    // A private copy of something I sent from another computer of mine (same account): bring this computer in step.
    async ingestSelf(r) {
      const tag = (n) => r.tags.find((t) => t[0] === n);
      const peer = r.tags.find((t) => t[0] === "p")?.[1];
      if (!peer || peer === this.pk || !/^[0-9a-f]{64}$/.test(peer) || tag("typing") || tag("talk")) return null;
      let c = await contactGet(peer);
      if (c && c.status === "blocked") return null;
      if ((await metaGet("tomb") || {})[peer] >= r.created_at) return null;
      const changed = (x = {}) => this.dispatchEvent(new CustomEvent("update", { detail: { pk: peer, ...x } }));
      if (tag("state")) return this.applyState(peer, r);
      if (tag("receipt")) {
        const [, state, ...ids] = tag("receipt");
        if (state === "read") {
          for (const id of ids.slice(0, 200)) {
            const m2 = await msgGet(id);
            if (m2 && m2.pk === peer && m2.dir === "in") {
              m2.rd = true;
              await msgPut(m2);
              if (c) c.read = Math.max(c.read || 0, m2.t);
            }
          }
          if (c) await contactPut(c);
          changed({ ids, contact: true });
        }
        return null;
      }
      const ctl = ["edit", "del", "react"].find((n) => tag(n));
      if (ctl) {
        const target = await msgGet(tag(ctl)[1]);
        if (!target || target.pk !== peer) return null;
        if (ctl === "react") {
          target.rx = { ...target.rx || {} };
          const e = String(r.content || "").slice(0, 8);
          if (e) target.rx[this.pk] = e;
          else delete target.rx[this.pk];
          await msgPut(target);
          changed({ id: target.id });
          return null;
        }
        if (target.dir !== "out" || target.gone) return null;
        if (ctl === "edit" && !target.recalled && r.created_at > (target.editedAt || 0)) {
          target.text = String(r.content || "").slice(0, 4e3);
          target.editedAt = r.created_at;
          await msgPut(target);
        }
        if (ctl === "del") {
          target.recalled = true;
          target.text = "";
          target.audio = null;
          target.data = null;
          await msgPut(target);
        }
        changed({ id: target.id });
        return null;
      }
      if (tag("att")) return this.ingestAtt(r, peer, "out", c, this.pk);
      let kind = "text", audio = null, mime = null, ms = 0;
      if (tag("t")?.[1] === "tx-page") kind = "page";
      else if (tag("voice")) {
        const v = tag("voice");
        if (!v[2] || v[2].length > VOICE_MAX_B64 * 1.2 || !/^audio\//.test(v[1] || "")) return null;
        kind = "voice";
        mime = v[1];
        audio = v[2];
        ms = Math.min(+v[3] || 0, VOICE_MAX_MS);
      }
      const re = r.tags.find((t) => t[0] === "e" && t[3] === "reply");
      const m = { id: r.id, pk: peer, dir: "out", t: Math.min(r.created_at, now2()), kind, text: String(r.content || "").slice(0, 4e3), audio, mime, ms, sent: 1, total: RELAYS.length, state: "sent", synced: true };
      if (re) m.replyTo = re[1];
      if (!c) c = { pk: peer, name: "", status: "known", pin: false, ts: 0, read: 0 };
      else if (c.status === "unknown") c.status = "known";
      if (!await msgAdd(m)) return null;
      c.ts = Math.max(c.ts || 0, m.t);
      c.read = Math.max(c.read || 0, m.t);
      await contactPut(c);
      this.dispatchEvent(new CustomEvent("selfmsg", { detail: { msg: m, contact: c } }));
      return m;
    }
    // my other devices should agree with me about people: accepted or not, name, blocked, pinned, muted, archived
    async syncState(c) {
      if (!c || !await this.syncOn()) return;
      c.stAt = now2();
      try {
        if (c.status !== "removed") await contactPut(c);
      } catch (e) {
      }
      const body = { name: c.name || "", status: c.status, pin: !!c.pin, muted: !!c.muted, archived: !!c.archived, theirName: c.theirName || "" };
      const tags = c.group ? [["p", this.pk], ["g", c.gid, c.name || ""], ["state"]] : [["p", c.pk], ["state"]];
      Promise.allSettled(this.getPool().publish(RELAYS, wrapEvent({ kind: 14, created_at: c.stAt, tags, content: JSON.stringify(body) }, this.sk, this.pk)));
    }
    async applyState(pk, r) {
      let b;
      try {
        b = JSON.parse(r.content);
      } catch (e) {
        return null;
      }
      let c = await contactGet(pk);
      if (c && (c.stAt || 0) >= r.created_at) return null;
      if ((await metaGet("tomb") || {})[pk] >= r.created_at) return null;
      const changed = () => this.dispatchEvent(new CustomEvent("update", { detail: { pk, contact: true } }));
      if (b.status === "removed") {
        if (c && c.status === "blocked") {
          await contactDel(pk);
          changed();
        }
        return null;
      }
      if (!c) {
        if (pk.startsWith("g:") || b.status !== "known" && b.status !== "blocked") return null;
        c = { pk, name: "", status: b.status, pin: false, ts: 0, read: 0 };
      }
      if (b.status === "blocked") {
        c.status = "blocked";
        await msgsDelFor(pk);
        const t = await metaGet("tomb") || {};
        t[pk] = now2();
        await metaSet("tomb", t);
      } else {
        if (b.name) c.name = b.name;
        if (b.theirName && !c.theirName) c.theirName = b.theirName;
        if (b.status === "known") c.status = "known";
        c.pin = !!b.pin;
        c.muted = !!b.muted;
        c.archived = !!b.archived;
      }
      c.stAt = r.created_at;
      await contactPut(c);
      changed();
      return null;
    }
    // a short-lived signed note proving I own this address (used to turn alerts on and off)
    proof(action, ep = "") {
      return finalizeEvent({ kind: 27235, created_at: now2(), tags: [], content: JSON.stringify({ a: action, ep }) }, this.sk);
    }
    async syncOn() {
      return (await getSettings()).syncSelf !== false;
    }
    // ---------------- group chats: one message, wrapped separately to every member ----------------
    // A group chat is a "contact" whose pk is 'g:<id>' and that carries members/admins. Every group rumor lists all members in its p tags,
    // so the same rumor (same id) is wrapped once per member; replies, reactions and edits can therefore point at it.
    async fanout(members, tpl, selfCopy = true) {
      const out = [];
      for (const pk of members) {
        if (pk === this.pk) continue;
        out.push(firstOk(this.getPool().publish(RELAYS, wrapEvent(tpl, this.sk, pk, true))));
      }
      if (selfCopy && await this.syncOn()) Promise.allSettled(this.getPool().publish(RELAYS, wrapEvent(tpl, this.sk, this.pk)));
      return Promise.all(out);
    }
    async groupTags(g, extra = []) {
      return [...g.members.map((pk) => ["p", pk]), ["g", g.gid, g.name], ...(await this.profileTags()).filter((t) => t[0] === "name"), ...extra];
    }
    async sendGroup(gpk, { text = "", kind = "text", audio, mime, ms, reply, sys } = {}) {
      const g = await contactGet(gpk);
      if (!g || !g.members) throw new Error("unknown group");
      const extra = [];
      if (sys) extra.push(["sys"]);
      if (kind === "voice") extra.push(["voice", mime, audio, String(ms || 0)]);
      if (reply) extra.push(["e", reply, "", "reply"]);
      const tpl = { kind: 14, created_at: now2(), tags: await this.groupTags(g, extra), content: kind === "voice" ? "[voice clip]" : text };
      const id = getEventHash({ ...tpl, pubkey: this.pk });
      const m = { id, pk: gpk, from: this.pk, dir: "out", t: tpl.created_at, kind: sys ? "sys" : kind, text: tpl.content, audio: kind === "voice" ? audio : null, mime: mime || null, ms: ms || 0, sent: null, total: Math.max(1, g.members.length - 1) };
      if (reply) m.replyTo = reply;
      await msgAdd(m);
      const done = this.fanout(g.members, tpl).then((res) => {
        m.sent = res.filter(Boolean).length;
        m.total = Math.max(1, res.length);
        if (m.sent > 0) m.state = "sent";
        msgPut(m);
        return m;
      });
      return { m, done };
    }
    async groupControl(gpk, type, p = {}) {
      const g = await contactGet(gpk);
      if (!g || !g.members) return [];
      if (type === "typing" || type === "receipt") return [];
      const extra = [];
      let content = "";
      if (type === "edit") {
        extra.push(["edit", p.id]);
        content = p.text;
      }
      if (type === "del") extra.push(["del", p.id]);
      if (type === "react") {
        extra.push(["react", p.id]);
        content = p.emoji || "";
      }
      if (type === "gmeta") {
        extra.push(["gmeta"]);
        content = JSON.stringify({ name: g.name, members: g.members, admins: g.admins, v: g.v });
      }
      if (type === "gleave") extra.push(["gleave"]);
      const tags = await this.groupTags(g, extra);
      if (type === "gmeta") {
        for (const x of p.to || []) if (!g.members.includes(x)) tags.unshift(["p", x]);
      }
      const tpl = { kind: 14, created_at: now2(), tags, content };
      return this.fanout(p.to || g.members, tpl);
    }
    async ingestGroup(r, fromSelf) {
      const tag = (n) => r.tags.find((t) => t[0] === n), g = tag("g"), gid = String(g[1] || "");
      if (!/^[0-9a-f]{8,40}$/.test(gid)) return null;
      const gpk = "g:" + gid, from = r.pubkey;
      const ps = [...new Set(r.tags.filter((t) => t[0] === "p").map((t) => t[1]).filter((x) => /^[0-9a-f]{64}$/.test(x)))].slice(0, 24);
      if (!ps.includes(this.pk)) return null;
      let gc = await contactGet(gpk);
      if (gc && gc.status === "blocked") return null;
      if ((await metaGet("tomb") || {})[gpk] >= r.created_at) return null;
      if (tag("typing") || tag("receipt")) return null;
      if (tag("state")) return fromSelf ? this.applyState(gpk, r) : null;
      const changed = (x = {}) => this.dispatchEvent(new CustomEvent("update", { detail: { pk: gpk, ...x } }));
      const sender = fromSelf ? null : await contactGet(from);
      const nm = String(tag("name")?.[1] || "").slice(0, 40);
      const create = async (name, members, admins) => {
        const known2 = fromSelf || sender && sender.status === "known";
        gc = { pk: gpk, group: true, gid, name: String(name || "Group").slice(0, 40), members, admins: admins.length ? admins : [from], creator: from, v: 1, status: known2 ? "known" : "unknown", pin: false, ts: r.created_at, read: 0, names: {} };
        await contactPut(gc);
        return gc;
      };
      if (tag("gmeta")) {
        let meta;
        try {
          meta = JSON.parse(r.content);
        } catch (e) {
          return null;
        }
        const members = [...new Set((meta.members || []).filter((x) => /^[0-9a-f]{64}$/.test(x)))].slice(0, 24), admins = (meta.admins || []).filter((x) => members.includes(x));
        if (!gc) {
          if (!members.includes(this.pk)) return null;
          await create(meta.name, members, admins);
          gc.v = meta.v || 1;
          await contactPut(gc);
          changed({ group: true });
          return null;
        }
        if (!fromSelf && !gc.admins.includes(from)) return null;
        if ((meta.v || 0) <= (gc.v || 0)) return null;
        gc.name = String(meta.name || gc.name).slice(0, 40);
        gc.members = members;
        gc.admins = admins.length ? admins : gc.admins;
        gc.v = meta.v;
        gc.removed = !members.includes(this.pk);
        await contactPut(gc);
        changed({ group: true });
        return null;
      }
      if (tag("gleave")) {
        if (!gc || !gc.members.includes(from)) return null;
        gc.members = gc.members.filter((x) => x !== from);
        gc.admins = gc.admins.filter((x) => x !== from);
        if (!gc.admins.length && gc.members.length) gc.admins = [gc.members[0]];
        await contactPut(gc);
        changed({ group: true });
        return null;
      }
      if (!gc) await create(g[2], ps, [from]);
      if (!fromSelf && !gc.members.includes(from)) return null;
      if (nm && !fromSelf && (gc.names || {})[from] !== nm) {
        gc.names = { ...gc.names || {}, [from]: nm };
        await contactPut(gc);
      }
      const ctl = ["edit", "del", "react"].find((n) => tag(n));
      if (ctl) {
        const target = await msgGet(tag(ctl)[1]);
        if (!target || target.pk !== gpk) return null;
        if (ctl === "react") {
          target.rx = { ...target.rx || {} };
          const e = String(r.content || "").slice(0, 8);
          if (e) target.rx[from] = e;
          else delete target.rx[from];
          await msgPut(target);
          changed({ id: target.id });
          return null;
        }
        const author = target.from || (target.dir === "out" ? this.pk : null);
        if (author !== from || target.gone) return null;
        if (ctl === "edit" && !target.recalled && r.created_at > (target.editedAt || 0)) {
          target.text = String(r.content || "").slice(0, 4e3);
          target.editedAt = r.created_at;
          await msgPut(target);
        }
        if (ctl === "del") {
          target.recalled = true;
          target.text = "";
          target.audio = null;
          target.data = null;
          await msgPut(target);
        }
        changed({ id: target.id });
        return null;
      }
      if (tag("att")) {
        if (gc.status !== "known") return null;
        return this.ingestAtt(r, gpk, fromSelf ? "out" : "in", gc, from);
      }
      let kind = tag("sys") ? "sys" : "text", audio = null, mime = null, ms = 0;
      if (tag("voice")) {
        const v = tag("voice");
        if (!v[2] || v[2].length > VOICE_MAX_B64 * 1.2 || !/^audio\//.test(v[1] || "")) return null;
        kind = "voice";
        mime = v[1];
        audio = v[2];
        ms = Math.min(+v[3] || 0, VOICE_MAX_MS);
      }
      const re = r.tags.find((t) => t[0] === "e" && t[3] === "reply");
      const m = { id: r.id, pk: gpk, from, dir: fromSelf ? "out" : "in", t: Math.min(r.created_at, now2()), kind, text: String(r.content || "").slice(0, 4e3), audio, mime, ms };
      if (fromSelf) {
        m.sent = 1;
        m.total = Math.max(1, gc.members.length - 1);
        m.state = "sent";
        m.synced = true;
      }
      if (re) m.replyTo = re[1];
      if (!await msgAdd(m)) return null;
      gc.ts = Math.max(gc.ts || 0, m.t);
      if (fromSelf) gc.read = Math.max(gc.read || 0, m.t);
      await contactPut(gc);
      this.dispatchEvent(new CustomEvent(fromSelf ? "selfmsg" : "msg", { detail: { msg: m, contact: gc } }));
      return m;
    }
    // ---------------- pictures and files: cut into pieces, one wrapped event each, put back together on arrival ----------------
    ingestAtt(r, pk, dir, contact, from) {
      this.attq = (this.attq || Promise.resolve()).then(() => this.attPiece(r, pk, dir, contact, from)).catch(() => null);
      return this.attq;
    }
    async attPiece(r, pk, dir, c, from) {
      const t = r.tags.find((x) => x[0] === "att"), [, fid, name, mime, size, i4, n] = t, idx3 = +i4, total = +n, bytes = +size;
      if (!/^[0-9a-f]{16}$/.test(fid || "") || !(total >= 1 && total <= Math.ceil(ATT_MAX * 1.4 / ATT_CHUNK) + 1) || !(idx3 >= 0 && idx3 < total) || !(bytes > 0 && bytes <= ATT_MAX)) return null;
      const part = String(r.content || "");
      if (!part || part.length > ATT_CHUNK + 8 || !B64.test(part)) return null;
      let m = await msgGet(fid);
      if (m && (m.pk !== pk || m.from !== from || !m.parts)) return null;
      if (!m) {
        const img = IMG_TYPES.includes(mime), voice = AUDIO_RE.test(mime || "");
        m = { id: fid, pk, from, dir, t: Math.min(r.created_at, now2()), kind: voice ? "voice" : img ? "img" : "file", ms: voice ? Math.min(+(r.tags.find((x) => x[0] === "ms") || [])[1] || 0, VOICE_MAX_MS) : 0, name: String(name || "file").replace(/[\u0000-\u001f\\/:*?"<>|]/g, "_").slice(0, 80), mime: img || voice ? mime : "application/octet-stream", size: bytes, text: "", parts: {}, n: total };
        if (dir === "out") {
          m.sent = 1;
          m.total = 1;
          m.state = "sent";
          m.synced = true;
        }
      }
      if (total !== m.n) return null;
      const cap = r.tags.find((x) => x[0] === "cap"), re = r.tags.find((x) => x[0] === "e" && x[3] === "reply");
      if (cap && !m.text) m.text = String(cap[1] || "").slice(0, 1e3);
      if (re && !m.replyTo) m.replyTo = re[1];
      m.parts[idx3] = part;
      if (Object.keys(m.parts).length < total) {
        await msgPut(m);
        return null;
      }
      const whole = Array.from({ length: total }, (_, k) => m.parts[k]).join("");
      if (m.kind === "voice") m.audio = whole;
      else m.data = whole;
      delete m.parts;
      delete m.n;
      await msgPut(m);
      c.ts = Math.max(c.ts || 0, m.t);
      if (dir === "out") c.read = Math.max(c.read || 0, m.t);
      await contactPut(c);
      this.dispatchEvent(new CustomEvent(dir === "out" ? "selfmsg" : "msg", { detail: { msg: m, contact: c } }));
      return m;
    }
    async sendAtt(toPk, { name, mime, data, size, caption = "", reply, voice = false, ms = 0 } = {}) {
      const group = String(toPk).startsWith("g:"), g = group ? await contactGet(toPk) : null;
      if (group && (!g || !g.members)) throw new Error("unknown group");
      const fid = [...crypto.getRandomValues(new Uint8Array(8))].map((b) => b.toString(16).padStart(2, "0")).join("");
      const img = IMG_TYPES.includes(mime), total = Math.ceil(data.length / ATT_CHUNK);
      const peers = group ? g.members.filter((x) => x !== this.pk) : [toPk];
      const m = { id: fid, pk: toPk, from: this.pk, dir: "out", t: now2(), kind: voice ? "voice" : img ? "img" : "file", name, mime: img || voice ? mime : "application/octet-stream", size, text: caption, [voice ? "audio" : "data"]: data, ms: voice ? ms : 0, sent: null, total: group ? Math.max(1, peers.length) : RELAYS.length, prog: 0, n: total };
      if (reply) m.replyTo = reply;
      await msgAdd(m);
      const syncOn = await this.syncOn(), prof = await this.profileTags();
      const done = (async () => {
        let worst = Infinity;
        const have = new Set(peers);
        for (let k = 0; k < total; k++) {
          const att = ["att", fid, name, m.mime, String(size), String(k), String(total)], extra = [att];
          if (k === 0 && caption) extra.push(["cap", caption]);
          if (k === 0 && voice) extra.push(["ms", String(ms)]);
          if (k === 0 && reply) extra.push(["e", reply, "", "reply"]);
          const tags = group ? await this.groupTags(g, extra) : [["p", toPk], ...prof, ...extra];
          const tpl = { kind: 14, created_at: now2(), tags, content: data.slice(k * ATT_CHUNK, (k + 1) * ATT_CHUNK) };
          if (syncOn) Promise.allSettled(this.getPool().publish(RELAYS, wrapEvent(tpl, this.sk, this.pk)));
          let pending = peers, best = 0;
          for (let attempt = 0; attempt < 4 && pending.length; attempt++) {
            if (attempt) await new Promise((ok) => setTimeout(ok, 900 * attempt));
            const res = await Promise.all(pending.map((pk) => Promise.allSettled(this.getPool().publish(RELAYS, wrapEvent(tpl, this.sk, pk, k === 0))).then((rs) => rs.filter((x) => x.status === "fulfilled").length)));
            best = Math.max(best, ...res);
            pending = pending.filter((pk, j) => !res[j]);
          }
          if (pending.length) pending.forEach((pk) => have.delete(pk));
          worst = Math.min(worst, group ? 1 : best);
          m.prog = k + 1;
          this.dispatchEvent(new CustomEvent("progress", { detail: { id: fid, pk: toPk, prog: m.prog, n: total } }));
          await new Promise((ok) => setTimeout(ok, 220));
        }
        m.sent = group ? have.size : worst;
        m.total = group ? Math.max(1, peers.length) : RELAYS.length;
        delete m.prog;
        delete m.n;
        if (m.sent > 0) m.state = "sent";
        await msgPut(m);
        return m;
      })();
      return { m, done };
    }
    // ---- codes (see the helpers at the top of this file)
    async codes() {
      const l = await metaGet("codes") || [], t = now2();
      return l.filter((c) => c.exp > t);
    }
    async makeCode(extra = {}) {
      const code = makeCodeText(), [h, p] = await Promise.all([codeHash(code), codeProof(code)]), t = now2(), exp = t + CODE_TTL;
      const ev = finalizeEvent({ kind: 30078, created_at: t, tags: [["d", h], ["t", "tx-code"], ["expiration", String(exp)]], content: JSON.stringify({ v: 1, n: (await metaGet("profile"))?.name || "", k: this.npub, ...extra }) }, this.sk);
      if (!await firstOk(this.getPool().publish(RELAYS, ev))) throw new Error("Could not reach the servers. Check your connection and try again.");
      const list = await this.codes();
      list.push({ h, p, code, at: t, exp, ...extra });
      await metaSet("codes", list);
      return { code, h, exp };
    }
    async lookupCode(raw) {
      const code = normCode(raw);
      if (!validCode(code)) throw new Error("A code has 8 letters and numbers, like K7P-4M9Q.");
      const h = await codeHash(code), evs = await this.getPool().querySync(RELAYS, { kinds: [30078], "#d": [h] }, { maxWait: 7e3 });
      const ev = evs.filter((e) => e.tags.some((t) => t[0] === "d" && t[1] === h)).sort((a, b) => b.created_at - a.created_at)[0];
      if (!ev) throw new Error("That code was not found. It may have a typo, or be used already, or be older than a day.");
      const exp = +(ev.tags.find((t) => t[0] === "expiration")?.[1] || 0);
      if (ev.tags.some((t) => t[0] === "used") || !ev.content) throw new Error("That code was already used. Ask for a new one.");
      if (exp && exp < now2()) throw new Error("That code ran out (they last 24 hours). Ask for a new one.");
      let j;
      try {
        j = JSON.parse(ev.content);
      } catch (e) {
        throw new Error("That code looks damaged. Ask for a new one.");
      }
      const pk = parseAddress(j.k);
      if (!pk || pk !== ev.pubkey) throw new Error("That code looks damaged. Ask for a new one.");
      return { pk, name: String(j.n || "").replace(/[\u0000-\u001f]/g, "").slice(0, 40), team: j.team || null, code, h, exp };
    }
    async useCode(info) {
      const tpl = { kind: 14, created_at: now2(), tags: [["p", info.pk], ["codeuse", await codeProof(info.code)], ...await this.profileTags()], content: "" };
      await firstOk(this.getPool().publish(RELAYS, wrapEvent(tpl, this.sk, info.pk)));
    }
    async markCodeUsed(h) {
      const ev = finalizeEvent({ kind: 30078, created_at: now2() + 1, tags: [["d", h], ["used", "1"], ["expiration", String(now2() + 3600)]], content: "" }, this.sk);
      await firstOk(this.getPool().publish(RELAYS, ev));
    }
    // ---- team: a list of everyone on a team, published by the owner (signed, so nobody else can change it); the owner approves who is on it
    async team() {
      return await metaGet("team") || null;
    }
    async teamCreate(name) {
      const myN = (await metaGet("profile"))?.name || "";
      const t = { tid: bytesToHex(crypto.getRandomValues(new Uint8Array(6))), name: String(name || "My team").trim().slice(0, 40) || "My team", owner: true, members: [{ k: this.pk, n: myN }], reqs: [] };
      await metaSet("team", t);
      await this.teamPublish();
      return t;
    }
    async teamPublish() {
      const t = await this.team();
      if (!t || !t.owner) return false;
      const ev = finalizeEvent({ kind: 30078, created_at: now2(), tags: [["d", "tx-team-" + t.tid], ["t", "tx-team"]], content: JSON.stringify({ v: 1, name: t.name, members: t.members.slice(0, 200).map((m) => ({ k: m.k, n: String(m.n || "").slice(0, 40) })) }) }, this.sk);
      return firstOk(this.getPool().publish(RELAYS, ev));
    }
    async teamApprove(k) {
      const t = await this.team();
      if (!t || !t.owner) return;
      const r = t.reqs.find((x) => x.k === k);
      t.reqs = t.reqs.filter((x) => x.k !== k);
      if (r && !t.members.some((m) => m.k === k)) t.members.push({ k, n: r.n || "" });
      await metaSet("team", t);
      await this.teamPublish();
    }
    async teamDecline(k) {
      const t = await this.team();
      if (!t || !t.owner) return;
      t.reqs = t.reqs.filter((x) => x.k !== k);
      await metaSet("team", t);
    }
    async teamRemove(k) {
      const t = await this.team();
      if (!t || !t.owner || k === this.pk) return;
      t.members = t.members.filter((m) => m.k !== k);
      await metaSet("team", t);
      await this.teamPublish();
    }
    async teamJoin(ownerPk, tid, name) {
      const t = await this.team();
      if (t) return false;
      await metaSet("team", { tid, name, owner: false, ownerPk, members: [], at: now2() });
      return true;
    }
    async teamRefresh() {
      const t = await this.team();
      if (!t || t.owner) return t;
      const evs = await this.getPool().querySync(RELAYS, { kinds: [30078], authors: [t.ownerPk], "#d": ["tx-team-" + t.tid] }, { maxWait: 7e3 });
      const ev = evs.sort((a, b) => b.created_at - a.created_at)[0];
      if (!ev) return t;
      try {
        const j = JSON.parse(ev.content);
        if (Array.isArray(j.members)) {
          t.members = j.members.filter((m) => /^[0-9a-f]{64}$/.test(m.k)).slice(0, 200).map((m) => ({ k: m.k, n: String(m.n || "").slice(0, 40) }));
          if (j.name) t.name = String(j.name).slice(0, 40);
          t.at = now2();
          await metaSet("team", t);
        }
      } catch (e) {
      }
      return t;
    }
    async teamLeave() {
      await metaSet("team", null);
    }
    async profileTags() {
      const n = (await metaGet("profile"))?.name;
      return n ? [["name", String(n).slice(0, 40)]] : [];
    }
    async send(toPk, o = {}) {
      if (o.kind === "file") return this.sendAtt(toPk, o);
      if (o.kind === "voice" && o.audio) return this.sendAtt(toPk, { name: "voice", mime: o.mime, data: o.audio, size: Math.floor(o.audio.length * 3 / 4), voice: true, ms: o.ms, reply: o.reply });
      if (String(toPk).startsWith("g:")) return this.sendGroup(toPk, o);
      const { text = "", kind = "text", audio, mime, ms, reply } = o;
      const tags = [["p", toPk], ...await this.profileTags()];
      if (kind === "page") tags.push(["t", "tx-page"]);
      if (kind === "voice") tags.push(["voice", mime, audio, String(ms || 0)]);
      if (reply) tags.push(["e", reply, "", "reply"]);
      const tpl = { kind: 14, created_at: now2(), tags, content: kind === "voice" ? "[voice clip]" : kind === "page" ? "[page]" : text };
      const id = getEventHash({ ...tpl, pubkey: this.pk });
      const wrap = wrapEvent(tpl, this.sk, toPk, true);
      if (await this.syncOn()) Promise.allSettled(this.getPool().publish(RELAYS, wrapEvent(tpl, this.sk, this.pk)));
      const m = { id, pk: toPk, dir: "out", t: tpl.created_at, kind, text: tpl.content, audio: kind === "voice" ? audio : null, mime: mime || null, ms: ms || 0, sent: null, total: RELAYS.length };
      if (reply) m.replyTo = reply;
      await msgAdd(m);
      const done = Promise.allSettled(this.getPool().publish(RELAYS, wrap)).then((res) => {
        m.sent = res.filter((x) => x.status === "fulfilled").length;
        if (m.sent > 0 && !m.state) m.state = "sent";
        msgPut(m);
        return m;
      });
      return { m, done };
    }
    // control messages: edit / delete for everyone / reaction / delivery + read receipts / typing. Never shown as chat messages.
    async control(toPk, type, p = {}) {
      if (String(toPk).startsWith("g:")) return this.groupControl(toPk, type, p);
      if (type === "game") {
        const gt = [["p", toPk], ["game", String(p.gid).slice(0, 32)]];
        await firstOk(this.getPool().publish(RELAYS, wrapEvent({ kind: 14, created_at: now2(), tags: gt, content: JSON.stringify(p.msg) }, this.sk, toPk, !!p.alert)));
        return [];
      }
      if (type === "talk") {
        const tk = [["p", toPk], ["talk", p.id, String(p.seq), p.end ? "1" : "0"]];
        if (p.mime) tk.push(["mime", p.mime]);
        await firstOk(this.getPool().publish(RELAYS, this.wrapEphemeral({ kind: 14, created_at: now2(), tags: tk, content: p.data || "" }, toPk)));
        return [];
      }
      const tags = [["p", toPk], ...await this.profileTags()];
      let content = "";
      if (type === "edit") {
        tags.push(["edit", p.id]);
        content = p.text;
      }
      if (type === "del") tags.push(["del", p.id]);
      if (type === "react") {
        tags.push(["react", p.id]);
        content = p.emoji || "";
      }
      if (type === "receipt") tags.push(["receipt", p.state, ...p.ids]);
      if (type === "typing") tags.push(["typing"]);
      const tpl = { kind: 14, created_at: now2(), tags, content };
      const wrap = type === "typing" ? this.wrapEphemeral(tpl, toPk) : wrapEvent(tpl, this.sk, toPk);
      if ((type === "edit" || type === "del" || type === "react" || type === "receipt" && p.state === "read") && await this.syncOn()) Promise.allSettled(this.getPool().publish(RELAYS, wrapEvent(tpl, this.sk, this.pk)));
      await firstOk(this.getPool().publish(RELAYS, wrap));
      return [];
    }
  };

  // src/sound.js
  var sound_exports = {};
  __export(sound_exports, {
    bell: () => bell,
    carriage: () => carriage,
    click: () => click,
    decode: () => decode2,
    error: () => error,
    page: () => page,
    recOff: () => recOff,
    recOn: () => recOn,
    receive: () => receive,
    rxOff: () => rxOff,
    rxOn: () => rxOn,
    send: () => send,
    setSound: () => setSound,
    stats: () => stats,
    talkOff: () => talkOff,
    talkOn: () => talkOn,
    typeKey: () => typeKey,
    typeSpace: () => typeSpace,
    unlock: () => unlock
  });
  var ac = null;
  var on = true;
  var ctx = () => ac || (ac = new (window.AudioContext || self.AudioContext)());
  var setSound = (v) => {
    on = v;
  };
  function unlock() {
    try {
      ctx().resume();
    } catch (e) {
    }
  }
  function tone(f, t, d, { type = "sine", vol = 0.06, to } = {}) {
    const c = ctx(), o = c.createOscillator(), g = c.createGain(), t0 = c.currentTime + t;
    o.type = type;
    o.frequency.setValueAtTime(f, t0);
    if (to) o.frequency.exponentialRampToValueAtTime(to, t0 + d);
    g.gain.setValueAtTime(1e-4, t0);
    g.gain.exponentialRampToValueAtTime(vol, t0 + 0.01);
    g.gain.exponentialRampToValueAtTime(1e-4, t0 + d);
    o.connect(g).connect(c.destination);
    o.start(t0);
    o.stop(t0 + d + 0.02);
  }
  function noise(t, d, vol = 0.04, hp = 2e3) {
    const c = ctx(), n = Math.floor(c.sampleRate * d), b = c.createBuffer(1, n, c.sampleRate), x = b.getChannelData(0);
    for (let i4 = 0; i4 < n; i4++) x[i4] = (Math.random() * 2 - 1) * (1 - i4 / n);
    const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
    s.buffer = b;
    f.type = "highpass";
    f.frequency.value = hp;
    g.gain.value = vol;
    s.connect(f).connect(g).connect(c.destination);
    s.start(c.currentTime + t);
  }
  var stats = { plays: 0 };
  var play = (fn) => {
    if (!on) return;
    stats.plays++;
    try {
      fn();
    } catch (e) {
    }
  };
  var click = () => play(() => noise(0, 0.025, 0.05, 3e3));
  var send = () => play(() => {
    noise(0, 0.03, 0.05);
    tone(420, 0.02, 0.2, { type: "triangle", to: 1300, vol: 0.05 });
  });
  var receive = () => play(() => {
    tone(880, 0, 0.09, { type: "triangle" });
    tone(1320, 0.1, 0.14, { type: "triangle" });
  });
  var decode2 = () => play(() => noise(0, 0.35, 0.025, 1500));
  var page = () => play(() => {
    for (let i4 = 0; i4 < 4; i4++) {
      tone(1046, i4 * 0.5, 0.18, { type: "square", vol: 0.04 });
      tone(784, i4 * 0.5 + 0.2, 0.18, { type: "square", vol: 0.04 });
    }
  });
  var recOn = () => play(() => tone(660, 0, 0.08, { vol: 0.05 }));
  var recOff = () => play(() => {
    tone(990, 0, 0.06, { vol: 0.05 });
    tone(660, 0.07, 0.08, { vol: 0.05 });
  });
  var error = () => play(() => tone(180, 0, 0.25, { type: "sawtooth", vol: 0.04 }));
  var typeKey = () => play(() => {
    const f = 700 + Math.random() * 500;
    noise(0, 0.022, 0.05, f);
    tone(160 + Math.random() * 40, 0, 0.05, { type: "square", vol: 0.012 });
  });
  var typeSpace = () => play(() => {
    noise(0, 0.03, 0.04, 400);
    tone(110, 0, 0.07, { type: "square", vol: 0.014 });
  });
  var bell = () => play(() => {
    tone(2093, 0, 0.7, { vol: 0.045 });
    tone(3135, 0, 0.45, { vol: 0.02 });
  });
  var carriage = () => play(() => {
    noise(0, 0.22, 0.03, 600);
    tone(90, 0.02, 0.12, { type: "square", vol: 0.02 });
  });
  var talkOn = () => play(() => {
    noise(0, 0.05, 0.06, 1800);
    tone(1200, 0.03, 0.07, { type: "square", vol: 0.03 });
  });
  var talkOff = () => play(() => {
    tone(1500, 0, 0.07, { type: "square", vol: 0.03 });
    tone(1e3, 0.09, 0.1, { type: "square", vol: 0.03 });
    noise(0.18, 0.08, 0.05, 1500);
  });
  var rxOn = () => play(() => {
    noise(0, 0.09, 0.07, 1200);
    tone(900, 0.05, 0.05, { type: "square", vol: 0.02 });
  });
  var rxOff = () => play(() => {
    noise(0, 0.14, 0.06, 1e3);
  });

  // src/voice.js
  var b64 = (blob) => new Promise((r) => {
    const f = new FileReader();
    f.onload = () => r(String(f.result).split(",")[1]);
    f.readAsDataURL(blob);
  });
  async function startRec(onTick) {
    const stream2 = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, channelCount: 1 } });
    const mime = MediaRecorder.isTypeSupported("audio/webm;codecs=opus") ? "audio/webm;codecs=opus" : "audio/mp4";
    const rec2 = new MediaRecorder(stream2, { mimeType: mime, audioBitsPerSecond: 14e3 });
    const chunks = [];
    rec2.ondataavailable = (e) => e.data.size && chunks.push(e.data);
    const t0 = Date.now();
    let done = null;
    rec2.start(250);
    const tick2 = setInterval(() => {
      const ms = Date.now() - t0;
      onTick && onTick(ms);
      if (ms >= VOICE_MAX_MS) api.stop();
    }, 200);
    const finish = (keep) => {
      if (done) return done;
      clearInterval(tick2);
      done = new Promise((res) => {
        rec2.onstop = async () => {
          stream2.getTracks().forEach((t) => t.stop());
          if (!keep) return res(null);
          const blob = new Blob(chunks, { type: mime }), ms = Date.now() - t0, a = await b64(blob);
          res({ audio: a, mime: mime.split(";")[0] + (mime.includes("codecs") ? ";codecs=opus" : ""), ms, tooBig: a.length > VOICE_MAX_B64, tooShort: ms < 500 });
        };
        try {
          rec2.stop();
        } catch (e) {
          res(null);
        }
      });
      return done;
    };
    const api = { stop: () => finish(true), cancel: () => finish(false) };
    return api;
  }
  var cur = null;
  function toggle(audio, mime, onEnd) {
    if (cur) {
      cur.pause();
      const was = cur;
      cur = null;
      onEnd && onEnd();
      if (was._id === audio.slice(0, 40)) return false;
    }
    const a = new Audio("data:" + mime + ";base64," + audio);
    a._id = audio.slice(0, 40);
    cur = a;
    a.onended = () => {
      cur = null;
      onEnd && onEnd();
    };
    a.play().catch(() => {
      cur = null;
      onEnd && onEnd();
    });
    return true;
  }

  // src/talk.js
  var MIME = "audio/webm;codecs=opus";
  var b642 = (u8) => {
    let s = "";
    for (let i4 = 0; i4 < u8.length; i4 += 32768) s += String.fromCharCode.apply(null, u8.subarray(i4, i4 + 32768));
    return btoa(s);
  };
  var unb64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
  var talkSupported = () => !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
  var stream = null;
  async function micOpen() {
    if (stream && stream.getTracks().some((t) => t.readyState === "live")) return stream;
    stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, channelCount: 1 } });
    return stream;
  }
  function micClose() {
    if (stream) stream.getTracks().forEach((t) => t.stop());
    stream = null;
  }
  async function startTalk(send2, onLevel) {
    const s = await micOpen();
    const mime = MediaRecorder.isTypeSupported(MIME) ? MIME : "audio/mp4";
    const rec2 = new MediaRecorder(s, { mimeType: mime, audioBitsPerSecond: 24e3 });
    const id = Math.random().toString(36).slice(2, 10);
    let seq = 0, q2 = Promise.resolve(), stopped = false, meter = null, ac2 = null;
    try {
      ac2 = new (window.AudioContext || window.webkitAudioContext)();
      const an = ac2.createAnalyser();
      an.fftSize = 256;
      ac2.createMediaStreamSource(s).connect(an);
      const d = new Uint8Array(an.fftSize);
      meter = setInterval(() => {
        an.getByteTimeDomainData(d);
        let m = 0;
        for (const v of d) m = Math.max(m, Math.abs(v - 128));
        onLevel && onLevel(Math.min(1, m / 70));
      }, 80);
    } catch (e) {
    }
    const push = (data, end) => {
      const piece = { id, seq: seq++, mime: seq === 1 ? mime.split(";")[0] + (mime.includes("codecs") ? ";codecs=opus" : "") : "", data, end: !!end };
      q2 = q2.then(() => send2(piece)).catch(() => {
      });
      return q2;
    };
    rec2.ondataavailable = async (e) => {
      if (e.data && e.data.size) push(b642(new Uint8Array(await e.data.arrayBuffer())), false);
    };
    const done = new Promise((res) => {
      rec2.onstop = async () => {
        await new Promise((r) => setTimeout(r, 60));
        await push("", true);
        res();
      };
    });
    rec2.start(300);
    return { id, async stop() {
      if (stopped) return done;
      stopped = true;
      clearInterval(meter);
      try {
        ac2 && ac2.close();
      } catch (e) {
      }
      try {
        rec2.stop();
      } catch (e) {
      }
      return done;
    } };
  }
  var Rx = class {
    constructor(mime, onEnd) {
      this.mime = mime || MIME;
      this.next = 0;
      this.held = /* @__PURE__ */ new Map();
      this.ended = false;
      this.gap = null;
      this.onEnd = onEnd;
      this.parts = [];
      this.audio = new Audio();
      this.audio.autoplay = true;
      this.audio.preload = "auto";
      this.mse = !!(window.MediaSource && MediaSource.isTypeSupported(this.mime));
      this.q = [];
      this.sb = null;
      this.started = false;
      if (this.mse) {
        this.ms = new MediaSource();
        this.audio.src = URL.createObjectURL(this.ms);
        this.ms.addEventListener("sourceopen", () => {
          if (this.sb) return;
          try {
            this.sb = this.ms.addSourceBuffer(this.mime);
            this.sb.mode = "sequence";
            this.sb.addEventListener("updateend", () => this.pump());
            this.pump();
          } catch (e) {
            this.mse = false;
          }
        });
      }
      this.audio.addEventListener("ended", () => this.finish());
    }
    feed(seq, data, end) {
      if (end) {
        this.endSeq = seq;
      }
      if (data) this.held.set(seq, unb64(data));
      this.drain();
    }
    drain() {
      while (this.held.has(this.next)) {
        this.push(this.held.get(this.next));
        this.held.delete(this.next);
        this.next++;
      }
      if (this.endSeq !== void 0 && this.next >= this.endSeq) return this.close();
      if (this.held.size && !this.gap) this.gap = setTimeout(() => {
        this.gap = null;
        if (this.held.size) {
          this.next = Math.min(...this.held.keys());
          this.drain();
        }
      }, 1200);
    }
    push(u8) {
      this.parts.push(u8);
      if (!this.mse) return;
      this.q.push(u8);
      this.pump();
    }
    pump() {
      if (!this.sb || this.sb.updating || !this.q.length) {
        if (this.sb && !this.sb.updating && !this.q.length && this.closing) {
          try {
            if (this.ms.readyState === "open") this.ms.endOfStream();
          } catch (e) {
          }
        }
        return;
      }
      try {
        this.sb.appendBuffer(this.q.shift());
        if (!this.started) {
          this.started = true;
          this.audio.play().catch(() => {
          });
        }
      } catch (e) {
      }
    }
    close() {
      if (this.ended) return;
      this.ended = true;
      clearTimeout(this.gap);
      if (this.mse) {
        this.closing = true;
        this.pump();
      } else {
        const blob = new Blob(this.parts, { type: this.mime.split(";")[0] });
        this.audio.src = URL.createObjectURL(blob);
        this.audio.play().catch(() => this.finish());
      }
    }
    finish() {
      if (this.done) return;
      this.done = true;
      try {
        URL.revokeObjectURL(this.audio.src);
      } catch (e) {
      }
      this.onEnd && this.onEnd();
    }
    stop() {
      try {
        this.audio.pause();
      } catch (e) {
      }
      this.finish();
    }
  };

  // games/battleship/battleship.js
  var SIZE = 10;
  var FLEET = [["Carrier", 5], ["Battleship", 4], ["Cruiser", 3], ["Submarine", 3], ["Destroyer", 2]];
  var N = SIZE * SIZE;
  var idx = (r, c) => r * SIZE + c;
  var hex = (u8) => [...u8].map((b) => b.toString(16).padStart(2, "0")).join("");
  var sha = async (s) => hex(new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s))));
  var newSalt = () => hex(crypto.getRandomValues(new Uint8Array(16)));
  var lenOf = (name) => (FLEET.find((f) => f[0] === name) || [0, 0])[1];
  function randomFleet(rng = Math.random) {
    for (; ; ) {
      const used = /* @__PURE__ */ new Set(), ships = [];
      for (const [name, len] of FLEET) {
        for (let tries = 0; tries < 200; tries++) {
          const h = rng() < 0.5, r = Math.floor(rng() * (h ? SIZE : SIZE - len + 1)), c = Math.floor(rng() * (h ? SIZE - len + 1 : SIZE));
          const cells = Array.from({ length: len }, (_, k) => h ? idx(r, c + k) : idx(r + k, c));
          if (cells.some((x) => used.has(x))) continue;
          cells.forEach((x) => used.add(x));
          ships.push({ name, cells });
          break;
        }
      }
      if (ships.length === FLEET.length) return ships;
    }
  }
  function validFleet(ships) {
    if (!Array.isArray(ships) || ships.length !== FLEET.length) return false;
    const used = /* @__PURE__ */ new Set();
    for (const [name, len] of FLEET) {
      const s = ships.find((x) => x && x.name === name);
      if (!s || !Array.isArray(s.cells) || s.cells.length !== len) return false;
      const cs = [...s.cells].sort((a, b) => a - b);
      if (cs.some((x) => !Number.isInteger(x) || x < 0 || x >= N)) return false;
      const rows = cs.map((x) => Math.floor(x / SIZE)), cols = cs.map((x) => x % SIZE);
      const horiz = rows.every((r) => r === rows[0]) && cols.every((c, k) => c === cols[0] + k);
      const vert = cols.every((c) => c === cols[0]) && rows.every((r, k) => r === rows[0] + k);
      if (!horiz && !vert) return false;
      for (const x of cs) {
        if (used.has(x)) return false;
        used.add(x);
      }
    }
    return true;
  }
  var boardString = (ships) => FLEET.map(([n]) => n + ":" + ships.find((s) => s.name === n).cells.slice().sort((a, b) => a - b).join(",")).join(";");
  var Game = class _Game {
    // host = the player who invited (fires first). send(msg) delivers to the opponent. onChange() after any state change. onEvent(name) for sounds.
    // onSave(game): called just BEFORE every outgoing message; store game.toJSON() there.
    constructor({ host, send: send2, onChange = () => {
    }, onEvent = () => {
    }, onSave = null, rng = Math.random }) {
      Object.assign(this, { host: !!host, send: send2, onChange, onEvent, onSave, rng });
      this.phase = "placing";
      this.ships = randomFleet(rng);
      this.salt = newSalt();
      this.myCommit = null;
      this.theirCommit = null;
      this.sentReady = false;
      this.hostTurn = true;
      this.shotsAtMe = /* @__PURE__ */ new Map();
      this.myShots = /* @__PURE__ */ new Map();
      this.myN = 0;
      this.theirN = 0;
      this.pending = null;
      this.answers = /* @__PURE__ */ new Map();
      this.sunkMine = [];
      this.sunkTheirs = [];
      this.early = [];
      this.late = null;
      this.winner = null;
      this.verdict = null;
      this.revealSent = false;
      this.theirShips = null;
    }
    get myTurn() {
      return this.phase === "playing" && !this.pending && this.hostTurn === this.host;
    }
    // every message leaves through here: state is saved FIRST, so a crash can never leave the other side ahead of us
    out(m) {
      try {
        this.onSave && this.onSave(this);
      } catch (e) {
      }
      this.send(m);
    }
    changed() {
      try {
        this.onChange(this);
      } catch (e) {
      }
    }
    emit(n) {
      try {
        this.onEvent(n);
      } catch (e) {
      }
    }
    setFleet(ships) {
      if (this.phase !== "placing" || !validFleet(ships)) return false;
      this.ships = ships.map((s) => ({ name: s.name, cells: [...s.cells] }));
      this.changed();
      return true;
    }
    shuffle() {
      if (this.phase === "placing") {
        this.ships = randomFleet(this.rng);
        this.changed();
      }
    }
    async ready() {
      if (this.phase !== "placing" || !validFleet(this.ships)) return false;
      this.myCommit = await sha(boardString(this.ships) + "|" + this.salt);
      this.sentReady = true;
      this.phase = "waiting";
      this.out({ t: "ready", c: this.myCommit });
      await this.start();
      this.changed();
      return true;
    }
    async start() {
      if (this.phase !== "waiting" || !this.sentReady || !this.theirCommit) return;
      this.phase = "playing";
      this.emit("start");
      const q2 = this.early.sort((a, b) => a.n - b.n);
      this.early = [];
      for (const m of q2) await this.receive(m);
    }
    fire(i4) {
      if (!Number.isInteger(i4) || i4 < 0 || i4 >= N || !this.myTurn || this.myShots.has(i4)) return false;
      this.myN++;
      this.pending = { n: this.myN, i: i4 };
      this.out({ t: "shot", n: this.myN, i: i4 });
      this.emit("fire");
      this.changed();
      return true;
    }
    quit() {
      if (this.phase === "over") return;
      this.out({ t: "quit" });
      this.phase = "over";
      this.winner = "them";
      this.verdict = "forfeit";
      this.changed();
    }
    // Say again whatever the other side may have missed (message lost, app restarted, connection dropped). Safe to call any time; repeats are ignored.
    nudge() {
      if (this.phase === "waiting" && this.myCommit) this.out({ t: "ready", c: this.myCommit });
      else if (this.phase === "playing" && this.pending) this.out({ t: "shot", n: this.pending.n, i: this.pending.i });
      else if (this.phase === "over" && this.winner === "them" && this.revealSent) {
        const a = this.answers.get(this.theirN);
        if (a) this.out(a);
        this.out(this.endMsg());
      }
    }
    endMsg() {
      return { t: "end", b: this.ships, k: this.salt };
    }
    async receive(m) {
      if (!m || typeof m !== "object") return;
      if (m.t === "ready") {
        if (typeof m.c === "string" && /^[0-9a-f]{64}$/.test(m.c) && !this.theirCommit) {
          this.theirCommit = m.c;
          await this.start();
          this.changed();
        }
      } else if (m.t === "shot") {
        const { n, i: i4 } = m;
        if (!Number.isInteger(n) || !Number.isInteger(i4) || n < 1 || i4 < 0 || i4 >= N) return;
        if (this.phase !== "playing" && this.phase !== "over") {
          this.early.push(m);
          return;
        }
        if (n <= this.theirN) {
          const a = this.answers.get(n);
          if (a) this.out(a);
          if (this.phase === "over" && this.winner === "them" && this.revealSent) this.out(this.endMsg());
          return;
        }
        if (this.phase !== "playing" || n !== this.theirN + 1 || this.shotsAtMe.has(i4)) return;
        if (this.hostTurn === this.host) {
          if (!this.early.some((e) => e.n === n)) this.early.push(m);
          return;
        }
        let hit = false, ship = null;
        for (const s of this.ships) if (s.cells.includes(i4)) {
          hit = true;
          ship = s;
        }
        this.shotsAtMe.set(i4, hit);
        this.theirN = n;
        if (!hit) this.hostTurn = this.host;
        let sunk = null;
        if (ship && ship.cells.every((x) => this.shotsAtMe.get(x))) {
          sunk = ship.name;
          this.sunkMine.push(sunk);
        }
        const res = { t: "res", n, i: i4, hit, s: sunk };
        this.answers.set(n, res);
        this.out(res);
        this.emit(sunk ? "sunk-mine" : hit ? "hit-mine" : "miss-mine");
        if (this.sunkMine.length === FLEET.length) {
          this.phase = "over";
          this.winner = "them";
          this.revealSent = true;
          this.out(this.endMsg());
          this.emit("lost");
        }
        this.changed();
      } else if (m.t === "res") {
        const p = this.pending;
        if (!p || m.n !== p.n || m.i !== p.i) return;
        const hit = !!m.hit, s = typeof m.s === "string" && lenOf(m.s) && hit && !this.sunkTheirs.includes(m.s) ? m.s : null;
        this.myShots.set(p.i, { hit, s });
        this.pending = null;
        if (!hit) this.hostTurn = !this.host;
        if (s) this.sunkTheirs.push(s);
        this.emit(s ? "sunk" : hit ? "hit" : "miss");
        if (this.sunkTheirs.length === FLEET.length) {
          this.phase = "over";
          this.winner = "me";
          this.verdict = "unverified";
          this.emit("won");
        }
        this.changed();
        if (this.early.length) {
          const q2 = this.early.splice(0).sort((a, b) => a.n - b.n);
          for (const e of q2) await this.receive(e);
        }
        if (this.late) {
          const l = this.late;
          this.late = null;
          await this.receive(l);
        }
      } else if (m.t === "end" || m.t === "reveal") {
        if (this.pending) {
          this.late = m;
          return;
        }
        const ok = await this.verifyTheirs(m.b, m.k);
        if (validFleet(m.b)) this.theirShips = m.b;
        this.verdict = ok ? "fair" : "cheat";
        if (this.phase !== "over") {
          this.phase = "over";
          this.winner = "me";
        }
        if (m.t === "end" && !this.revealSent) {
          this.revealSent = true;
          this.out({ t: "reveal", b: this.ships, k: this.salt });
        }
        this.changed();
      } else if (m.t === "quit") {
        if (this.phase !== "over") {
          this.phase = "over";
          this.winner = "me";
          this.verdict = "forfeit";
          this.changed();
        }
      }
    }
    async verifyTheirs(ships, salt) {
      if (!validFleet(ships) || typeof salt !== "string" || !this.theirCommit) return false;
      if (await sha(boardString(ships) + "|" + salt) !== this.theirCommit) return false;
      const at = /* @__PURE__ */ new Map();
      ships.forEach((s) => s.cells.forEach((x) => at.set(x, s)));
      for (const [i4, r] of this.myShots) if (!!at.get(i4) !== r.hit) return false;
      for (const s of ships) if (s.cells.every((x) => this.myShots.has(x)) !== this.sunkTheirs.includes(s.name)) return false;
      return true;
    }
    // save / restore so a reload does not lose the game
    toJSON() {
      return {
        host: this.host,
        hostTurn: this.hostTurn,
        phase: this.phase,
        ships: this.ships,
        salt: this.salt,
        myCommit: this.myCommit,
        theirCommit: this.theirCommit,
        sentReady: this.sentReady,
        shotsAtMe: [...this.shotsAtMe],
        myShots: [...this.myShots],
        myN: this.myN,
        theirN: this.theirN,
        pending: this.pending,
        answers: [...this.answers],
        sunkMine: this.sunkMine,
        sunkTheirs: this.sunkTheirs,
        early: this.early,
        winner: this.winner,
        verdict: this.verdict,
        revealSent: this.revealSent
      };
    }
    static restore(o, opts) {
      const g = new _Game({ ...opts, host: o.host });
      if (o.hostTurn === void 0) o.hostTurn = o.host ? o.myN === o.theirN : o.theirN !== o.myN + 1 ? !o.host : o.host;
      Object.assign(g, o, { shotsAtMe: new Map(o.shotsAtMe), myShots: new Map(o.myShots), answers: new Map(o.answers) });
      return g;
    }
  };
  function botPick(game, rng = Math.random) {
    const shots = game.myShots, resolved = /* @__PURE__ */ new Set(), isHit = (x) => shots.get(x) && shots.get(x).hit;
    for (const [i4, r] of shots) {
      if (!r.s) continue;
      const len = lenOf(r.s);
      for (const [dr, dc] of [[0, 1], [1, 0]]) {
        const run2 = [i4], r0 = Math.floor(i4 / SIZE), c0 = i4 % SIZE;
        for (const sg of [-1, 1]) for (let k = 1; k < SIZE; k++) {
          const rr = r0 + dr * sg * k, cc = c0 + dc * sg * k;
          if (rr < 0 || cc < 0 || rr >= SIZE || cc >= SIZE) break;
          const x = idx(rr, cc);
          if (!isHit(x) || resolved.has(x)) break;
          run2.push(x);
        }
        if (run2.length >= len) {
          run2.sort((a, b) => a - b).slice(0, len).forEach((x) => resolved.add(x));
          break;
        }
      }
    }
    const live = (x) => isHit(x) && !resolved.has(x), score = new Array(N).fill(0);
    for (const [name, len] of FLEET) {
      if (game.sunkTheirs.includes(name)) continue;
      for (let r = 0; r < SIZE; r++) for (let c = 0; c < SIZE; c++) for (const [dr, dc] of [[0, 1], [1, 0]]) {
        if (r + dr * (len - 1) >= SIZE || c + dc * (len - 1) >= SIZE) continue;
        const cells = Array.from({ length: len }, (_, k) => idx(r + dr * k, c + dc * k));
        if (cells.some((x) => shots.has(x) && !live(x))) continue;
        const w = 1 + cells.filter(live).length * 60;
        cells.forEach((x) => {
          if (!shots.has(x)) score[x] += w;
        });
      }
    }
    let best = -1, pool = [];
    for (let x = 0; x < N; x++) {
      if (shots.has(x)) continue;
      if (score[x] > best) {
        best = score[x];
        pool = [x];
      } else if (score[x] === best) pool.push(x);
    }
    return pool[Math.floor(rng() * pool.length)];
  }
  function attachBot(game, { delay = 450 } = {}) {
    const prev2 = game.onChange;
    let timer = 0;
    const think = () => {
      if (timer || !game.myTurn) return;
      timer = setTimeout(() => {
        timer = 0;
        if (game.myTurn) game.fire(botPick(game, game.rng));
      }, delay + Math.random() * delay);
    };
    game.onChange = (g) => {
      prev2 && prev2(g);
      think();
    };
    if (game.phase === "placing") game.ready();
    return game;
  }

  // games/shared/commandcenter.js
  var esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  var rnd = (a, b) => a + Math.random() * (b - a);
  var hexRgb = (v) => {
    const m = String(v).trim().match(/^#([0-9a-f]{6})$/i);
    return m ? [parseInt(m[1].slice(0, 2), 16), parseInt(m[1].slice(2, 4), 16), parseInt(m[1].slice(4), 16)] : [79, 209, 255];
  };
  var CSS2 = `
.cc{--a:var(--ba,#4fd1ff);--ar:var(--bar,79,209,255);position:relative;max-width:980px;margin:0 auto;padding:8px 10px 16px;color:#d4efff;font-family:ui-monospace,'SF Mono',Menlo,Consolas,monospace;overflow:hidden;isolation:isolate;border-radius:14px}
.cc.red{--a:#ff4d5e;--ar:255,77,94}
.cc-bg,.cc-fx{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none}
.cc-bg{z-index:-1}.cc-fx{z-index:7}
.cc-top{display:flex;align-items:center;gap:8px;font-size:11px;letter-spacing:.18em;padding:6px 2px;border-bottom:1px solid rgba(var(--ar),.4)}
.cc-title{flex:1;color:var(--a);text-shadow:0 0 10px var(--a);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.cc-dot{display:inline-block;width:7px;height:7px;border-radius:50%;background:var(--a);margin-right:7px;box-shadow:0 0 8px var(--a);animation:ccblink 1.4s infinite}
.cc-clock{opacity:.85;font-variant-numeric:tabular-nums}
.cc-wx{font:inherit;font-size:10px;letter-spacing:.12em;color:inherit;background:rgba(var(--ar),.12);border:1px solid rgba(var(--ar),.5);border-radius:4px;padding:3px 6px;cursor:pointer}
.cc-sig{display:flex;gap:2px;align-items:flex-end;height:12px}.cc-sig i{width:3px;background:var(--a);opacity:.9;transition:height .4s}
.cc-tick{overflow:hidden;white-space:nowrap;font-size:9px;letter-spacing:.14em;opacity:.5;border-bottom:1px solid rgba(var(--ar),.18);padding:3px 0}
.cc-tick div{display:inline-block;animation:cctick 60s linear infinite}
.cc-main{display:block}
.cc-wrap{position:relative;max-width:440px;margin:10px auto;padding:6px;border:1px solid rgba(var(--ar),.5);border-radius:6px;background:rgba(2,10,20,.55);box-shadow:0 0 30px rgba(var(--ar),.12) inset,0 0 22px rgba(var(--ar),.16)}
.cc-wrap.turn{animation:ccturn 1.6s ease-in-out infinite}
.cc.red .cc-wrap{animation:ccred .55s ease-in-out infinite}
.cc-c{position:absolute;width:14px;height:14px;border:2px solid var(--a);z-index:4;filter:drop-shadow(0 0 4px var(--a))}
.cc-c.tl{left:-3px;top:-3px;border-right:0;border-bottom:0}.cc-c.tr{right:-3px;top:-3px;border-left:0;border-bottom:0}.cc-c.bl{left:-3px;bottom:-3px;border-right:0;border-top:0}.cc-c.br{right:-3px;bottom:-3px;border-left:0;border-top:0}
.cc-stage{position:relative;z-index:1}
.cc-scan{position:absolute;inset:0;pointer-events:none;z-index:3;overflow:hidden;border-radius:4px;background:repeating-linear-gradient(0deg,rgba(255,255,255,.04) 0 1px,transparent 1px 3px);animation:ccflick 6s infinite}
.cc-scan::after{content:'';position:absolute;left:0;right:0;height:28%;background:linear-gradient(180deg,transparent,rgba(var(--ar),.08),transparent);animation:ccscan 5.5s linear infinite}
.cc-lb{position:absolute;left:0;right:0;height:0;background:#000;z-index:6;transition:height .5s ease}.cc-lb.t{top:0}.cc-lb.b{bottom:0}
.cc-wrap.cin .cc-lb{height:22px}
.cc-side{max-width:440px;margin:0 auto}
.cc-stats{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}
.cc-stat{border:1px solid rgba(var(--ar),.35);border-radius:5px;padding:5px 2px 4px;text-align:center;background:rgba(var(--ar),.06)}
.cc-stat b{display:block;font-size:17px;color:var(--a);text-shadow:0 0 8px var(--a);font-variant-numeric:tabular-nums}
.cc-stat span{font-size:8px;letter-spacing:.16em;opacity:.65}
.cc-meters{margin-top:8px;display:grid;gap:5px}
.cc-m{display:flex;align-items:center;gap:8px;font-size:9px;letter-spacing:.14em}.cc-m>span{width:74px;opacity:.75}
.cc-m div{flex:1;display:flex;gap:2px}.cc-m i{flex:1;height:8px;background:rgba(var(--ar),.12);border-radius:1px}.cc-m i.on{background:var(--a);box-shadow:0 0 6px var(--a)}.cc-m.low i.on{background:#ff4d5e;box-shadow:0 0 6px #ff4d5e}
.cc-comms{margin-top:10px;border:1px solid rgba(var(--ar),.35);border-radius:6px;background:rgba(0,8,16,.62);padding:7px 9px;font-size:11px;line-height:1.55;min-height:10.6em}
.cc-comms h4{margin:0 0 4px;font-size:9px;letter-spacing:.24em;opacity:.55;font-weight:400;display:flex;justify-content:space-between}
.cc-l{white-space:normal;word-break:break-word}.cc-l .t{opacity:.45;margin-right:4px}.cc-l b{font-weight:600;letter-spacing:.06em}
.cc-l.good{color:#7dffb0}.cc-l.bad{color:#ff8791}.cc-l.alert{color:#ffd24a}.cc-l.dim{opacity:.6}
.cc-l:last-child .x::after{content:'\\2588';animation:ccblink .8s infinite;margin-left:2px;opacity:.8}
@keyframes ccblink{50%{opacity:.25}}@keyframes cctick{to{transform:translateX(-50%)}}@keyframes ccscan{from{top:-30%}to{top:110%}}
@keyframes ccflick{0%,96%,100%{opacity:1}97%{opacity:.82}98%{opacity:1}99%{opacity:.9}}
@keyframes ccturn{0%,100%{box-shadow:0 0 30px rgba(var(--ar),.12) inset,0 0 14px rgba(var(--ar),.18)}50%{box-shadow:0 0 36px rgba(var(--ar),.22) inset,0 0 30px rgba(var(--ar),.5)}}
@keyframes ccred{0%,100%{box-shadow:0 0 30px rgba(255,77,94,.15) inset,0 0 14px rgba(255,77,94,.25)}50%{box-shadow:0 0 50px rgba(255,77,94,.4) inset,0 0 36px rgba(255,77,94,.7)}}
@media(min-width:820px){.cc-main{display:grid;grid-template-columns:minmax(0,440px) minmax(280px,1fr);gap:16px;align-items:start}.cc-wrap{margin:10px 0}.cc-side{max-width:none;margin:10px 0 0}}
@media(prefers-reduced-motion:reduce){.cc *{animation:none!important}}`;
  function createCommandCenter(root, { title = "GAME", callsign = "CAPTAIN" } = {}) {
    root.innerHTML = `<style>${CSS2}</style><div class="cc"><canvas class="cc-bg"></canvas><canvas class="cc-fx"></canvas>
    <div class="cc-top"><span class="cc-title"><i class="cc-dot"></i>CMD // ${esc(title)} // ${esc(callsign)}</span><span class="cc-clock">T+00:00</span><button type="button" class="cc-wx"></button><span class="cc-sig"><i></i><i></i><i></i><i></i></span></div>
    <div class="cc-tick"><div></div></div>
    <div class="cc-main"><div class="cc-wrap"><span class="cc-c tl"></span><span class="cc-c tr"></span><span class="cc-c bl"></span><span class="cc-c br"></span><div class="cc-stage"></div><div class="cc-scan"></div><div class="cc-lb t"></div><div class="cc-lb b"></div></div>
    <div class="cc-side"><div class="cc-stats"></div><div class="cc-meters"></div><div class="cc-comms"><h4><span>COMMS // ENCRYPTED</span><span>LIVE</span></h4><div class="cc-log"></div></div></div></div></div>`;
    const $2 = (s) => root.querySelector(s), el = $2(".cc"), wrap = $2(".cc-wrap"), bg = $2(".cc-bg"), fxc = $2(".cc-fx"), logEl = $2(".cc-log"), statsEl = $2(".cc-stats"), metersEl = $2(".cc-meters"), wxBtn = $2(".cc-wx"), clockEl = $2(".cc-clock"), sig = [...root.querySelectorAll(".cc-sig i")];
    const t0 = Date.now(), clock = () => {
      const s = Math.floor((Date.now() - t0) / 1e3);
      return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
    };
    const api = { stage: $2(".cc-stage"), wx: "clear", onLog: null, onLightning: null };
    const bits = ["SAT-LINK " + Math.random().toString(16).slice(2, 8).toUpperCase(), "SONAR ARRAY ONLINE", "REACTOR 94%", "DEPTH 214M", "ENCRYPTION AES-256", "RELAY HANDSHAKE OK", "GPS LOCK 9 SATS", "COMMS CLEAR", "WIND 14KT", "SEA STATE 3", "RADAR SWEEP 360", "FUEL 78%"];
    $2(".cc-tick div").textContent = (bits.join("  \u25AA  ") + "  \u25AA  ").repeat(4);
    const queue = [];
    let typing = false, lastLog = Date.now();
    const pump = () => {
      if (typing || !queue.length) return;
      typing = true;
      const m = queue.shift();
      lastLog = Date.now();
      const line2 = document.createElement("div");
      line2.className = "cc-l " + m.kind;
      line2.innerHTML = `<span class="t">${clock()}</span><b>${esc(m.src)}</b> \u25B8 <span class="x"></span>`;
      logEl.appendChild(line2);
      while (logEl.children.length > 7) logEl.firstChild.remove();
      const x = line2.querySelector(".x"), step = queue.length > 2 ? 5 : 2;
      let i4 = 0;
      try {
        api.onLog && api.onLog(m);
      } catch (e) {
      }
      const tick2 = () => {
        if (!root.isConnected) return;
        i4 += step;
        x.textContent = m.text.slice(0, i4);
        if (i4 < m.text.length) setTimeout(tick2, 20);
        else {
          typing = false;
          pump();
        }
      };
      tick2();
    };
    api.log = (text, kind = "info", src = "OPS") => {
      queue.push({ text: String(text), kind, src });
      if (queue.length > 6) queue.splice(0, queue.length - 6);
      pump();
    };
    let amb = [];
    api.ambient = (lines) => {
      amb = lines || [];
    };
    const chatter = setInterval(() => {
      if (amb.length && !queue.length && !typing && Date.now() - lastLog > 9e3) {
        const l = amb[Math.floor(Math.random() * amb.length)];
        api.log(l[1], "dim", l[0]);
      }
    }, 3e3);
    const stats2 = /* @__PURE__ */ new Map(), meters = /* @__PURE__ */ new Map();
    api.stat = (key, value, { suffix = "" } = {}) => {
      let e = stats2.get(key);
      if (!e) {
        const d = document.createElement("div");
        d.className = "cc-stat";
        d.innerHTML = `<b>0</b><span>${esc(key)}</span>`;
        statsEl.appendChild(d);
        e = { b: d.firstChild, cur: 0, to: 0, text: false, suffix };
        stats2.set(key, e);
      }
      e.suffix = suffix;
      if (typeof value === "number") {
        e.to = value;
        e.text = false;
      } else {
        e.text = true;
        e.b.textContent = value;
      }
    };
    api.meter = (key, value, max) => {
      let e = meters.get(key);
      if (!e) {
        const d = document.createElement("div");
        d.className = "cc-m";
        d.innerHTML = `<span>${esc(key)}</span><div>${"<i></i>".repeat(max)}</div>`;
        metersEl.appendChild(d);
        e = { d, segs: [...d.querySelectorAll("i")] };
        meters.set(key, e);
      }
      e.segs.forEach((s, i4) => s.classList.toggle("on", i4 < value));
      e.d.classList.toggle("low", value / max <= 0.3);
    };
    let altTimer = 0;
    api.alert = (level, ms) => {
      el.classList.toggle("red", level === "red");
      clearTimeout(altTimer);
      if (level && ms) altTimer = setTimeout(() => el.classList.remove("red"), ms);
    };
    api.turn = (on2) => wrap.classList.toggle("turn", !!on2);
    let cinT = 0;
    api.cinematic = (ms = 2e3) => {
      wrap.classList.add("cin");
      clearTimeout(cinT);
      cinT = setTimeout(() => wrap.classList.remove("cin"), ms);
    };
    let shk = 0;
    api.shake = (p = 0.6) => {
      shk = Math.max(shk, p);
    };
    const flashes = [];
    api.flash = (c = "255,255,255", ms = 250) => flashes.push({ c, t0: performance.now(), d: ms });
    const WX = ["clear", "night", "storm"];
    api.weather = (k) => {
      api.wx = WX.includes(k) ? k : "clear";
      wxBtn.textContent = "WX " + api.wx.toUpperCase();
      if (api.wx !== "storm") bolts.length = 0;
    };
    wxBtn.onclick = () => api.weather(WX[(WX.indexOf(api.wx) + 1) % WX.length]);
    const dust = Array.from({ length: 50 }, () => ({ x: Math.random(), y: Math.random(), v: rnd(4e-3, 0.02), s: rnd(0.6, 1.8), a: rnd(0.1, 0.5) }));
    const drops = Array.from({ length: 150 }, () => ({ x: Math.random(), y: Math.random(), l: rnd(10, 26), v: rnd(0.9, 1.5) })), bolts = [];
    let W = 0, H = 0, AC = [79, 209, 255], last = 0, raf = 0, nextBolt = 4, lightA = 0, accAt = -9, T = 0;
    const fit = () => {
      const r = el.getBoundingClientRect(), dpr = Math.min(2, window.devicePixelRatio || 1);
      W = Math.max(1, Math.round(r.width));
      H = Math.max(1, Math.round(r.height));
      for (const c of [bg, fxc]) {
        c.width = Math.round(W * dpr);
        c.height = Math.round(H * dpr);
        c.getContext("2d").setTransform(dpr, 0, 0, dpr, 0, 0);
      }
    };
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(fit) : null;
    ro && ro.observe(el);
    fit();
    const A = (a) => `rgba(${AC[0]},${AC[1]},${AC[2]},${a})`;
    const drawBg = (dt) => {
      const c = bg.getContext("2d");
      c.clearRect(0, 0, W, H);
      const g = c.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, "#061b30");
      g.addColorStop(1, "#010710");
      c.fillStyle = g;
      c.fillRect(0, 0, W, H);
      c.strokeStyle = A(0.05);
      c.lineWidth = 1;
      const off = T * 12 % 40;
      c.beginPath();
      for (let y = -40 + off; y < H; y += 40) {
        c.moveTo(0, y);
        c.lineTo(W, y);
      }
      for (let x = 0; x < W; x += 40) {
        c.moveTo(x, 0);
        c.lineTo(x, H);
      }
      c.stroke();
      c.strokeStyle = A(0.1);
      c.beginPath();
      c.arc(W * 0.85, H * 0.12, 90, 0, 6.283);
      c.arc(W * 0.85, H * 0.12, 55, 0, 6.283);
      c.stroke();
      const a = T * 0.8;
      c.beginPath();
      c.moveTo(W * 0.85, H * 0.12);
      c.lineTo(W * 0.85 + Math.cos(a) * 90, H * 0.12 + Math.sin(a) * 90);
      c.stroke();
      for (const d of dust) {
        d.y -= d.v * dt;
        if (d.y < 0) {
          d.y = 1;
          d.x = Math.random();
        }
        c.fillStyle = A(d.a * 0.6);
        c.fillRect(d.x * W, d.y * H, d.s, d.s);
      }
    };
    const drawFx = (dt) => {
      const c = fxc.getContext("2d");
      c.clearRect(0, 0, W, H);
      if (api.wx === "night") {
        c.fillStyle = "rgba(0,8,26,.3)";
        c.fillRect(0, 0, W, H);
        for (const [x0, ph] of [[W * 0.1, 0], [W * 0.9, 2]]) {
          const ang = -Math.PI / 2 + Math.sin(T * 0.5 + ph) * 0.65, L2 = H * 1.1, sp = 0.13;
          const g = c.createLinearGradient(x0, H, x0 + Math.cos(ang) * L2, H + Math.sin(ang) * L2);
          g.addColorStop(0, "rgba(210,235,255,.2)");
          g.addColorStop(1, "rgba(210,235,255,0)");
          c.fillStyle = g;
          c.beginPath();
          c.moveTo(x0, H);
          c.lineTo(x0 + Math.cos(ang - sp) * L2, H + Math.sin(ang - sp) * L2);
          c.lineTo(x0 + Math.cos(ang + sp) * L2, H + Math.sin(ang + sp) * L2);
          c.closePath();
          c.fill();
        }
      }
      if (api.wx === "storm") {
        c.fillStyle = "rgba(6,14,28,.28)";
        c.fillRect(0, 0, W, H);
        c.strokeStyle = "rgba(200,225,255,.32)";
        c.lineWidth = 1;
        c.beginPath();
        for (const d of drops) {
          d.y += d.v * dt * 1.6;
          d.x -= d.v * dt * 0.25;
          if (d.y > 1) {
            d.y = -0.05;
            d.x = Math.random() * 1.2;
          }
          const x = d.x * W, y = d.y * H;
          c.moveTo(x, y);
          c.lineTo(x - d.l * 0.25, y + d.l);
        }
        c.stroke();
        nextBolt -= dt;
        if (nextBolt <= 0) {
          nextBolt = rnd(6, 13);
          lightA = 1;
          try {
            api.onLightning && api.onLightning();
          } catch (e) {
          }
          let x = rnd(W * 0.2, W * 0.8), y = 0;
          const pts = [[x, y]];
          while (y < H * 0.6) {
            x += rnd(-30, 30);
            y += rnd(18, 40);
            pts.push([x, y]);
          }
          bolts.push({ pts, t: 0 });
        }
        if (lightA > 0) {
          c.fillStyle = `rgba(215,232,255,${lightA * 0.34})`;
          c.fillRect(0, 0, W, H);
          lightA = Math.max(0, lightA - dt * (Math.random() < 0.1 ? 0.3 : 2.4));
        }
        for (let i4 = bolts.length - 1; i4 >= 0; i4--) {
          const b = bolts[i4];
          b.t += dt;
          if (b.t > 0.25) {
            bolts.splice(i4, 1);
            continue;
          }
          c.strokeStyle = `rgba(235,245,255,${1 - b.t / 0.25})`;
          c.lineWidth = 2.2;
          c.shadowColor = "#bcd8ff";
          c.shadowBlur = 14;
          c.beginPath();
          b.pts.forEach((p, k) => k ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]));
          c.stroke();
          c.shadowBlur = 0;
        }
      }
      const now4 = performance.now();
      for (let i4 = flashes.length - 1; i4 >= 0; i4--) {
        const f = flashes[i4], u = (now4 - f.t0) / f.d;
        if (u >= 1) {
          flashes.splice(i4, 1);
          continue;
        }
        c.fillStyle = `rgba(${f.c},${(1 - u) * 0.35})`;
        c.fillRect(0, 0, W, H);
      }
    };
    const frame = (ts) => {
      raf = requestAnimationFrame(frame);
      if (!root.isConnected) {
        cancelAnimationFrame(raf);
        clearInterval(chatter);
        clearInterval(clk);
        return;
      }
      if (document.hidden) {
        last = ts;
        return;
      }
      const dt = Math.min(0.05, (ts - last) / 1e3 || 0.016);
      last = ts;
      T += dt;
      if (T - accAt > 1.5) {
        accAt = T;
        const v = getComputedStyle(root).getPropertyValue("--ac");
        AC = hexRgb(v);
        el.style.setProperty("--ba", `rgb(${AC})`);
        el.style.setProperty("--bar", AC.join(","));
      }
      drawBg(dt);
      drawFx(dt);
      for (const e of stats2.values()) if (!e.text) {
        e.cur += (e.to - e.cur) * Math.min(1, dt * 8);
        const v = Math.abs(e.to - e.cur) < 0.5 ? e.to : e.cur;
        e.b.textContent = Math.round(v) + e.suffix;
      }
      if (shk > 0.01) {
        wrap.style.transform = `translate(${rnd(-1, 1) * shk * 6}px,${rnd(-1, 1) * shk * 6}px)`;
        shk *= 0.9;
      } else if (wrap.style.transform) wrap.style.transform = "";
    };
    const clk = setInterval(() => {
      clockEl.textContent = "T+" + clock();
      sig.forEach((s, i4) => {
        s.style.height = Math.round(4 + (i4 + 1) * 2 + Math.random() * 3) + "px";
      });
    }, 1e3);
    api.weather("clear");
    raf = requestAnimationFrame(frame);
    api.destroy = () => {
      cancelAnimationFrame(raf);
      clearInterval(chatter);
      clearInterval(clk);
      ro && ro.disconnect();
      root.innerHTML = "";
    };
    return api;
  }

  // games/battleship/ui.js
  var L = "ABCDEFGHIJ";
  var idx2 = (r, c) => r * SIZE + c;
  var lenOf2 = (n) => (FLEET.find((f) => f[0] === n) || [0, 0])[1];
  var rnd2 = (a, b) => a + Math.random() * (b - a);
  var esc2 = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  var rgb = (v) => {
    const m = String(v).trim().match(/^#([0-9a-f]{6})$/i);
    return m ? [parseInt(m[1].slice(0, 2), 16), parseInt(m[1].slice(2, 4), 16), parseInt(m[1].slice(4), 16)] : [79, 209, 255];
  };
  function makeSound() {
    let ac2 = null, muted = false;
    try {
      muted = localStorage.getItem("bs-mute") === "1";
    } catch (e) {
    }
    const ctx2 = () => ac2 || (ac2 = new (window.AudioContext || window.webkitAudioContext)());
    const tone2 = (f, t, d, { type = "sine", vol = 0.08, to } = {}) => {
      const c = ctx2(), o = c.createOscillator(), g = c.createGain(), t0 = c.currentTime + t;
      o.type = type;
      o.frequency.setValueAtTime(f, t0);
      if (to) o.frequency.exponentialRampToValueAtTime(to, t0 + d);
      g.gain.setValueAtTime(1e-4, t0);
      g.gain.exponentialRampToValueAtTime(vol, t0 + 0.02);
      g.gain.exponentialRampToValueAtTime(1e-4, t0 + d);
      o.connect(g).connect(c.destination);
      o.start(t0);
      o.stop(t0 + d + 0.05);
    };
    const noise2 = (t, d, { vol = 0.15, type = "lowpass", f = 800 } = {}) => {
      const c = ctx2(), n = Math.floor(c.sampleRate * d), b = c.createBuffer(1, n, c.sampleRate), x = b.getChannelData(0);
      for (let i4 = 0; i4 < n; i4++) x[i4] = (Math.random() * 2 - 1) * Math.pow(1 - i4 / n, 2);
      const s = c.createBufferSource(), fl = c.createBiquadFilter(), g = c.createGain();
      s.buffer = b;
      fl.type = type;
      fl.frequency.value = f;
      g.gain.value = vol;
      s.connect(fl).connect(g).connect(c.destination);
      s.start(c.currentTime + t);
    };
    const S2 = {
      start: () => {
        tone2(220, 0, 0.5, { type: "sawtooth", vol: 0.05, to: 440 });
        tone2(660, 0.35, 0.3, { vol: 0.06 });
      },
      ping: () => tone2(1500, 0, 0.45, { vol: 0.06, to: 750 }),
      hit: () => {
        noise2(0, 0.6, { vol: 0.3, f: 700 });
        tone2(95, 0, 0.45, { type: "sawtooth", vol: 0.14, to: 32 });
      },
      miss: () => noise2(0, 0.4, { vol: 0.14, type: "bandpass", f: 1700 }),
      sunk: () => {
        S2.hit();
        noise2(0.15, 0.9, { vol: 0.2, f: 400 });
        tone2(110, 0.3, 1, { type: "square", vol: 0.05, to: 60 });
      },
      win: () => [523, 659, 784, 1047, 1319].forEach((f, i4) => tone2(f, i4 * 0.13, 0.5, { type: "triangle", vol: 0.09 })),
      lose: () => [392, 330, 262, 196].forEach((f, i4) => tone2(f, i4 * 0.28, 0.6, { type: "sawtooth", vol: 0.05 })),
      radio: () => {
        noise2(0, 0.1, { vol: 0.05, type: "bandpass", f: 2600 });
        tone2(1900, 0.09, 0.04, { vol: 0.015 });
      },
      thunder: () => {
        noise2(0.1, 1.8, { vol: 0.32, f: 170 });
        noise2(0.5, 1.4, { vol: 0.18, f: 110 });
      }
    };
    let ambNodes = null;
    const amb = (on2) => {
      try {
        if (on2 && !muted && !ambNodes) {
          const c = ctx2(), g = c.createGain(), lp = c.createBiquadFilter(), o1 = c.createOscillator(), o2 = c.createOscillator(), lfo = c.createOscillator(), lg = c.createGain();
          g.gain.value = 1e-4;
          g.gain.exponentialRampToValueAtTime(0.03, c.currentTime + 2);
          lp.type = "lowpass";
          lp.frequency.value = 230;
          o1.type = o2.type = "sawtooth";
          o1.frequency.value = 55;
          o2.frequency.value = 55.7;
          lfo.frequency.value = 0.12;
          lg.gain.value = 70;
          lfo.connect(lg).connect(lp.frequency);
          o1.connect(lp);
          o2.connect(lp);
          lp.connect(g).connect(c.destination);
          [o1, o2, lfo].forEach((o) => o.start());
          ambNodes = { stop() {
            g.gain.cancelScheduledValues(c.currentTime);
            g.gain.setTargetAtTime(1e-4, c.currentTime, 0.3);
            setTimeout(() => [o1, o2, lfo].forEach((o) => {
              try {
                o.stop();
              } catch (e) {
              }
            }), 1500);
          } };
        } else if ((!on2 || muted) && ambNodes) {
          ambNodes.stop();
          ambNodes = null;
        }
      } catch (e) {
      }
    };
    return { amb, play(n) {
      if (muted) return;
      try {
        S2[n] && S2[n]();
      } catch (e) {
      }
    }, unlock() {
      try {
        ctx2().resume();
      } catch (e) {
      }
    }, get muted() {
      return muted;
    }, toggle() {
      muted = !muted;
      try {
        localStorage.setItem("bs-mute", muted ? "1" : "0");
      } catch (e) {
      }
      return muted;
    } };
  }
  var CSS3 = `
.cc .bsx{padding:2px;max-width:none}
.bsx{max-width:440px;margin:0 auto;padding:10px;color:#d4efff;font-family:inherit;-webkit-user-select:none;user-select:none}
.bsx-top{display:flex;gap:8px;align-items:stretch}
.bsx-status{flex:1;border:1px solid var(--a);border-radius:8px;padding:9px 11px;font-size:13px;letter-spacing:.07em;text-transform:uppercase;min-height:2.7em;display:flex;align-items:center;background:linear-gradient(90deg,rgba(var(--ar),.18),rgba(var(--ar),.03));text-shadow:0 0 8px var(--a);box-shadow:0 0 14px rgba(var(--ar),.25) inset}
.bsx-status.me{animation:bsxp 1.1s ease-in-out infinite}
.bsx-mute{width:44px;border:1px solid var(--a);border-radius:8px;background:rgba(var(--ar),.1);color:inherit;font-size:18px;cursor:pointer}
.bsx-lab{margin:12px 2px 5px;font-size:11px;letter-spacing:.22em;display:flex;flex-wrap:wrap;gap:4px 10px;align-items:center}.bsx-lab>span:first-child{opacity:.8}
.bsx canvas{display:block;margin:0 auto;border-radius:10px;border:1px solid rgba(var(--ar),.6);box-shadow:0 0 22px rgba(var(--ar),.28),0 0 2px var(--a)}
.bsx-hint{text-align:center;font-size:11px;opacity:.6;margin-top:6px;letter-spacing:.05em}
.bsx-tally{display:flex;flex-wrap:wrap;gap:4px 10px;font-size:10px;letter-spacing:.06em;flex-basis:100%}.bsx-tally:empty{display:none}
.bsx-t{opacity:.9}.bsx-t i{font-style:normal;letter-spacing:-1px;color:var(--a)}
.bsx-t.dead{text-decoration:line-through;color:#ff6b6b;opacity:.75}.bsx-t.dead i{color:#ff6b6b}
.bsx-bar{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}
.bsx-bar button{flex:1;min-width:90px;font:inherit;font-size:13px;letter-spacing:.08em;text-transform:uppercase;padding:12px 10px;border-radius:8px;border:1px solid var(--a);background:rgba(var(--ar),.1);color:#d4efff;cursor:pointer}
.bsx-bar button.go{background:linear-gradient(180deg,var(--a),rgba(var(--ar),.7));color:#001018;font-weight:700;border-color:transparent;animation:bsxp 1.4s ease-in-out infinite}
.bsx-bar button:disabled{opacity:.35;animation:none;cursor:not-allowed}
@keyframes bsxp{0%,100%{box-shadow:0 0 8px rgba(var(--ar),.25) inset,0 0 0 rgba(var(--ar),0)}50%{box-shadow:0 0 16px rgba(var(--ar),.45) inset,0 0 14px rgba(var(--ar),.35)}}
@media(prefers-reduced-motion:reduce){.bsx *{animation:none!important}}`;
  function mountBattleship(root, game, opts = {}) {
    const names = opts.names || { me: "YOUR", them: "ENEMY" }, snd = makeSound(), sfx = opts.sfx || ((n) => {
      if (opts.sound !== false) snd.play(n);
    });
    const ownCC = !opts.cc, cc = opts.cc || createCommandCenter(root, { title: opts.title || "BATTLESHIP", callsign: opts.callsign || "CAPTAIN" }), host = cc.stage;
    host.innerHTML = `<style>${CSS3}</style><div class="bsx"><div class="bsx-top"><div class="bsx-status"></div><button type="button" class="bsx-mute" aria-label="Sound"></button></div>
    <div id="bsx-seabox"><div class="bsx-lab"><span>${esc2(names.them)} WATERS</span><span class="bsx-tally" data-t="them"></span></div><canvas class="bsx-sea" style="touch-action:none"></canvas><div class="bsx-hint">Press, slide to aim, release to fire</div></div>
    <div class="bsx-lab"><span>${esc2(names.me)} FLEET</span><span class="bsx-tally" data-t="me"></span></div><canvas class="bsx-fleet" style="touch-action:none"></canvas><div class="bsx-hint" id="bsx-fhint">Drag a ship to move it. Tap a ship to turn it.</div>
    <div class="bsx-bar"></div></div>`;
    const $2 = (s) => root.querySelector(s), el = { status: $2(".bsx-status"), mute: $2(".bsx-mute"), seabox: $2("#bsx-seabox"), bar: $2(".bsx-bar"), fhint: $2("#bsx-fhint"), tt: $2("[data-t=them]"), tm: $2("[data-t=me]"), seaHint: $2("#bsx-seabox .bsx-hint") };
    const mk = (cv) => ({ cv, cx: cv.getContext("2d"), W: 0, cell: 0, ox: 0, oy: 0 });
    const sea = mk($2(".bsx-sea")), fleet = mk($2(".bsx-fleet")), boards = { sea, fleet };
    let AC = [79, 209, 255], ui = { draft: game.ships.map((s) => ({ name: s.name, cells: [...s.cells] })), aim: -1, down: false, drag: null, bad: 0, celebrate: 0 };
    const fx = [], parts = [], hidden = { sea: /* @__PURE__ */ new Set(), fleet: /* @__PURE__ */ new Set() };
    let shake = 0, T = 0, last = 0, raf = 0, colorAt = -9, flash = 0;
    let lastH = 0, RT = 0, slowUntil = 0, lastAim = -2;
    const cam = { sea: null, fleet: null }, sinking = /* @__PURE__ */ new Map(), sinkWait = /* @__PURE__ */ new Set();
    const A = (a) => `rgba(${AC[0]},${AC[1]},${AC[2]},${a})`;
    const pos = (B, i4) => ({ x: B.ox + (i4 % SIZE + 0.5) * B.cell, y: B.oy + (Math.floor(i4 / SIZE) + 0.5) * B.cell });
    const cellAt = (B, e) => {
      const r = B.cv.getBoundingClientRect(), px = (e.clientX - r.left) * (B.W / r.width), py = (e.clientY - r.top) * (B.W / r.height), c = Math.floor((px - B.ox) / B.cell), rr = Math.floor((py - B.oy) / B.cell);
      return { c, r: rr, i: c >= 0 && rr >= 0 && c < SIZE && rr < SIZE ? idx2(rr, c) : -1 };
    };
    const placing = () => game.phase === "placing";
    const size = (B, W) => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      B.W = W;
      B.ox = Math.round(W * 0.075);
      B.oy = B.ox;
      B.cell = (W - B.ox) / SIZE;
      B.cv.style.width = W + "px";
      B.cv.style.height = W + "px";
      B.cv.width = Math.round(W * dpr);
      B.cv.height = Math.round(W * dpr);
      B.cx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    let lastW = 0;
    const layout = () => {
      const W = Math.max(220, Math.min(420, (host.clientWidth || 380) - 12));
      lastW = host.clientWidth;
      lastH = window.innerHeight;
      el.seabox.style.display = placing() ? "none" : "";
      const avail = Math.max(300, (window.innerHeight || 900) - 410), seaW = placing() ? W : Math.max(190, Math.min(W, Math.round(avail * 0.62))), fleetW = placing() ? Math.min(W, Math.max(220, Math.round(avail * 0.8))) : Math.max(130, Math.min(Math.round(W * 0.66), Math.round(avail * 0.38)));
      size(sea, seaW);
      size(fleet, fleetW);
      if (typeof drawAll === "function") drawAll();
    };
    const tally = (sunk) => FLEET.map(([n, l]) => `<span class="bsx-t${sunk.includes(n) ? " dead" : ""}">${esc2(n)} <i>${"\u25AE".repeat(l)}</i></span>`).join("");
    const statusText = () => {
      if (game.phase === "placing") return "Deploy your fleet, captain";
      if (game.phase === "waiting") return "Fleet locked. Waiting for the other captain\u2026";
      if (game.phase === "playing") {
        const lastMine = game.myShots.get(lastKey(game.myShots)), lastTheirs = game.shotsAtMe.get(lastKey(game.shotsAtMe));
        if (game.pending) return "Torpedo in the water\u2026";
        if (game.myTurn) return lastMine && lastMine.hit ? "Direct hit! Fire again, captain!" : "Your shot, captain!";
        return lastTheirs ? `${names.them} scored a hit and fires again\u2026` : `${names.them} is taking aim\u2026`;
      }
      const v = { fair: "Both fleets checked: fair play.", cheat: "CHEAT DETECTED: their fleet does not match their answers.", unverified: "Checking their fleet\u2026", forfeit: "The other captain left." }[game.verdict] || "";
      return (game.winner === "me" ? "Victory! " : "Defeated. ") + v;
    };
    const sync = () => {
      const wasPlacing = el.seabox.style.display === "none", p = placing();
      if (wasPlacing !== p) layout();
      el.status.textContent = statusText();
      el.status.classList.toggle("me", game.myTurn);
      el.tt.innerHTML = tally(game.sunkTheirs);
      el.tm.innerHTML = p ? "" : tally(game.sunkMine);
      el.fhint.style.display = p ? "" : "none";
      el.seaHint.style.display = game.myTurn && game.myN < 3 ? "" : "none";
      el.mute.textContent = snd.muted ? "\u{1F507}" : "\u{1F50A}";
      const raw = game.phase === "playing" && game.hostTurn === game.host;
      if (raw !== ui.rawTurn) {
        ui.rawTurn = raw;
        cc.turn(raw);
        if (raw && ui.started && game.myN + game.theirN > 0) say("FLEET CMD", pick(["Your turn, captain. Choose your target.", "The enemy is silent. Your move.", "Guns are ready. Waiting on your order."]), "info");
      }
      const FC = FLEET.reduce((a, f) => a + f[1], 0), hits = [...game.myShots.values()].filter((v) => v.hit).length, hurt = [...game.shotsAtMe.values()].filter(Boolean).length;
      cc.stat("SHOTS", game.myN);
      cc.stat("HITS", hits);
      cc.stat("ACCURACY", game.myN ? Math.round(100 * hits / game.myN) : 0, { suffix: "%" });
      cc.stat("TARGET", ui.aim >= 0 ? coord(ui.aim) : "--");
      cc.meter("YOUR HULL", FC - hurt, FC);
      cc.meter("ENEMY", FC - hits, FC);
      snd.amb(game.phase === "playing" && !opts.sfx && opts.sound !== false);
      const ready = p && validFleet(ui.draft);
      el.bar.innerHTML = p ? `<button type="button" data-a="shuf">Shuffle</button><button type="button" data-a="go" class="go"${ready ? "" : " disabled"}>Ready!</button>` : game.phase === "over" ? `<button type="button" data-a="close" class="go">Close</button>${opts.onAgain ? '<button type="button" data-a="again">Play again</button>' : ""}` : `<button type="button" data-a="quit">Give up</button>`;
    };
    const boom = (b, x, y, big, soft) => {
      const B = boards[b], k = B.cell / 32;
      for (let i4 = 0; i4 < (big ? 90 : 46); i4++) {
        const a = rnd2(0, 6.283), sp = rnd2(30, big ? 300 : 180) * k;
        parts.push({ b, k: "fire", x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 25 * k, t: 0, max: rnd2(0.45, big ? 1.5 : 1), s: rnd2(2, big ? 8 : 5) * k });
      }
      for (let i4 = 0; i4 < (big ? 26 : 14); i4++) {
        const a = rnd2(0, 6.283), sp = rnd2(60, big ? 340 : 220) * k;
        parts.push({ b, k: "chunk", x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 90 * k, t: 0, max: rnd2(0.6, 1.2), s: rnd2(1.5, 3.5) * k, rot: rnd2(0, 6), vr: rnd2(-12, 12) });
      }
      for (let i4 = 0; i4 < 24; i4++) {
        const a = rnd2(0, 6.283), sp = rnd2(120, 380) * k;
        parts.push({ b, k: "spark", x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, t: 0, max: rnd2(0.25, 0.6), s: 1.5, h: rnd2(28, 55) });
      }
      fx.push({ b, k: "ring", x, y, t: 0, d: 0.6, r: B.cell * (big ? 3 : 1.5), c: "255,170,60" }, { b, k: "ring", x, y, t: -0.05, d: 0.45, r: B.cell * (big ? 4.4 : 2.3), c: "255,235,180" }, { b, k: "flash", x, y, t: 0, d: 0.28, r: B.cell * (soft ? 1.3 : big ? 3 : 1.5) }, ...soft ? [] : [{ b, k: "tint", t: 0, d: 0.35, c: b === "fleet" ? "255,60,40" : "255,190,80" }]);
      shake = Math.max(shake, big ? 1 : 0.55);
    };
    const splash = (b, x, y) => {
      const B = boards[b], k = B.cell / 32;
      fx.push({ b, k: "column", x, y, t: 0, d: 0.75, h: B.cell * 1.9 }, { b, k: "ring", x, y, t: 0, d: 0.8, r: B.cell * 1.3, c: "200,235,255" }, { b, k: "ring", x, y, t: -0.12, d: 0.8, r: B.cell * 0.8, c: "200,235,255" });
      for (let i4 = 0; i4 < 26; i4++) {
        const a = rnd2(-2.3, -0.84), sp = rnd2(80, 230) * k;
        parts.push({ b, k: "drop", x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, t: 0, max: rnd2(0.45, 0.9), s: rnd2(1.5, 3.2) * k });
      }
    };
    const text = (b, str, x, y, col, size2) => {
      for (let i4 = fx.length - 1; i4 >= 0; i4--) if (fx[i4].k === "text" && fx[i4].b === b) fx.splice(i4, 1);
      fx.push({ b, k: "text", str, x, y, t: 0, d: 1.3, col, size: size2 });
    };
    const shell = (b, from, to, done) => fx.push({ b, k: "shell", from, to, t: 0, d: 0.5, done, arc: boards[b].W * 0.2 });
    const firework = () => {
      const B = sea, x = rnd2(B.W * 0.15, B.W * 0.85), y = rnd2(B.W * 0.12, B.W * 0.5), h = rnd2(0, 360);
      for (let i4 = 0; i4 < 46; i4++) {
        const a = i4 / 46 * 6.283, sp = rnd2(60, 130);
        parts.push({ b: "sea", k: "spark", x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, t: 0, max: rnd2(0.9, 1.5), s: 2.2, h: h + rnd2(-20, 20) });
      }
      fx.push({ b: "sea", k: "flash", x, y, t: 0, d: 0.2, r: 40 });
    };
    const lastKey = (m) => {
      let k = -1;
      for (const x of m.keys()) k = x;
      return k;
    };
    const coord = (i4) => L[i4 % SIZE] + (Math.floor(i4 / SIZE) + 1), say = (src, txt, kind) => cc.log(txt, kind, src), pick = (a) => a[Math.floor(Math.random() * a.length)];
    const P = {
      hit: (c) => pick([`Direct hit at ${c}! Target is burning.`, `Contact confirmed at ${c}. We got her!`, `Impact at ${c}. Enemy vessel damaged.`]),
      miss: (c) => pick([`Splash at ${c}. Nothing but water.`, `Negative contact at ${c}.`, `Shot wide at ${c}. Recalibrating.`]),
      hitMine: (c) => pick([`We're hit at ${c}! Fires on deck!`, `Impact at ${c}! Damage control, move!`, `Hull breach at ${c}! Brace for more!`]),
      missMine: (c) => pick([`Enemy round missed us at ${c}.`, `Splash at ${c}. That was close.`, `Enemy shell fell short at ${c}.`])
    };
    const guessRun = (i4, len) => {
      const hit = (x) => {
        const q2 = game.myShots.get(x);
        return q2 && q2.hit;
      };
      for (const [dr, dc] of [[0, 1], [1, 0]]) {
        const run2 = [i4], r0 = Math.floor(i4 / SIZE), c0 = i4 % SIZE;
        for (const sg of [-1, 1]) for (let k = 1; k < SIZE; k++) {
          const rr = r0 + dr * sg * k, c2 = c0 + dc * sg * k;
          if (rr < 0 || c2 < 0 || rr >= SIZE || c2 >= SIZE || !hit(idx2(rr, c2))) break;
          run2.push(idx2(rr, c2));
        }
        if (run2.length >= len) return run2.sort((x, y) => x - y).slice(0, len);
      }
      return [i4];
    };
    const camZoom = (name, pt, z, d) => {
      cam[name] = { x: pt.x, y: pt.y, z, t0: RT, d };
    }, slow = (sec) => {
      slowUntil = RT + sec;
    };
    const chain2 = (b, cells, gap) => cells.forEach((c, k) => {
      const q2 = pos(boards[b], c);
      fx.push({ b, k: "call", t: -k * gap, d: 0.01, done: () => {
        boom(b, q2.x, q2.y, false, true);
        if (k % 2 === 0) sfx("hit");
      } });
    });
    const onEvent = (n) => {
      if (n === "start") {
        ui.started = true;
        sfx("start");
        cc.cinematic(1500);
        cc.flash("255,255,255", 300);
        text("sea", "BATTLE STATIONS", sea.W / 2, sea.W * 0.5, "#ffffff", 26);
        say("FLEET CMD", pick(["Battle stations! All hands to quarters.", "General quarters. This is not a drill."]), "alert");
        return;
      }
      if (n === "fire") {
        sfx("ping");
        const i4 = game.pending && game.pending.i;
        if (i4 != null) {
          shell("sea", { x: sea.W / 2, y: sea.W + 10 }, pos(sea, i4));
          fx.push({ b: "sea", k: "flash", x: sea.W / 2, y: sea.W - 2, t: 0, d: 0.2, r: sea.cell * 1 });
          say("GUNNERY", `Firing on ${coord(i4)}\u2026`, "dim");
        }
        return;
      }
      if (n === "hit" || n === "miss" || n === "sunk") {
        const i4 = lastKey(game.myShots), p = pos(sea, i4), r = game.myShots.get(i4);
        if (n === "miss") {
          splash("sea", p.x, p.y);
          sfx("miss");
          text("sea", "MISS", p.x, p.y - 8, "#bfe6ff", 15);
          say("SONAR", P.miss(coord(i4)), "info");
          return;
        }
        boom("sea", p.x, p.y, n === "sunk");
        sfx(n === "sunk" ? "sunk" : "hit");
        cc.flash("255,190,80", 220);
        cc.shake(n === "sunk" ? 0.9 : 0.4);
        text("sea", n === "sunk" ? `${r.s.toUpperCase()} SUNK!` : "DIRECT HIT! FIRE AGAIN", sea.W / 2, n === "sunk" ? sea.W * 0.42 : Math.max(40, p.y - 22), n === "sunk" ? "#ffd24a" : "#ff9a4a", n === "sunk" ? 28 : 17);
        if (n === "sunk") {
          chain2("sea", guessRun(i4, lenOf2(r.s)), 0.16);
          slow(1.1);
          camZoom("sea", p, 1.22, 1.8);
          cc.cinematic(1700);
          say("FLEET CMD", `Confirmed kill! Enemy ${r.s} is going down!`, "good");
        } else {
          camZoom("sea", p, 1.14, 0.8);
          say("SONAR", P.hit(coord(i4)), "good");
        }
        return;
      }
      if (n === "hit-mine" || n === "miss-mine" || n === "sunk-mine") {
        const i4 = lastKey(game.shotsAtMe), p = pos(fleet, i4), nm = n === "sunk-mine" ? game.sunkMine[game.sunkMine.length - 1] : null;
        hidden.fleet.add(i4);
        if (nm) sinkWait.add(nm);
        shell("fleet", { x: fleet.W / 2 + rnd2(-30, 30), y: -10 }, p, () => {
          hidden.fleet.delete(i4);
          if (n === "miss-mine") {
            splash("fleet", p.x, p.y);
            sfx("miss");
            say("LOOKOUT", P.missMine(coord(i4)), "info");
            return;
          }
          boom("fleet", p.x, p.y, !!nm);
          sfx(nm ? "sunk" : "hit");
          cc.alert("red", nm ? 4300 : 1600);
          cc.shake(nm ? 1 : 0.7);
          cc.flash("255,40,30", 300);
          say("DAMAGE CONTROL", P.hitMine(coord(i4)), "bad");
          if (nm) {
            sinkWait.delete(nm);
            sinking.set(nm, RT);
            chain2("fleet", game.ships.find((q2) => q2.name === nm).cells, 0.16);
            slow(1.1);
            camZoom("fleet", p, 1.2, 1.8);
            cc.cinematic(1700);
            text("fleet", "SHIP LOST", fleet.W / 2, fleet.W * 0.45, "#ff6b6b", 20);
            say("DAMAGE CONTROL", `We lost the ${nm}! All hands abandon ship!`, "bad");
          } else camZoom("fleet", p, 1.12, 0.7);
        });
        return;
      }
      if (n === "won") {
        sfx("win");
        ui.celebrate = T + 5;
        text("sea", "VICTORY!", sea.W / 2, sea.W * 0.5, "#ffd24a", 40);
        cc.cinematic(2e3);
        cc.flash("255,230,150", 450);
        cc.alert(null);
        say("FLEET CMD", "Enemy fleet destroyed. Victory is ours, captain!", "good");
      }
      if (n === "lost") {
        sfx("lose");
        text("fleet", "DEFEAT", fleet.W / 2, fleet.W * 0.5, "#ff6b6b", 30);
        say("FLEET CMD", "Our fleet is lost. Fall back, captain.", "bad");
      }
    };
    const prevEvent = game.onEvent;
    game.onEvent = (n) => {
      prevEvent && prevEvent(n);
      onEvent(n);
    };
    const prevChange = game.onChange;
    game.onChange = (g) => {
      prevChange && prevChange(g);
      sync();
    };
    const water = (B, sea_) => {
      const { cx, W } = B, g = cx.createLinearGradient(0, 0, 0, W);
      g.addColorStop(0, "#07305a");
      g.addColorStop(0.5, "#041d38");
      g.addColorStop(1, "#010a15");
      cx.fillStyle = g;
      cx.fillRect(0, 0, W, W);
      cx.save();
      cx.globalCompositeOperation = "lighter";
      for (let k = 0; k < 8; k++) {
        const x = (Math.sin(T * 0.17 + k * 2.1) * 0.5 + 0.5) * W, y = (Math.cos(T * 0.13 + k * 1.3) * 0.5 + 0.5) * W, r = B.cell * (2.2 + k % 3), c = cx.createRadialGradient(x, y, 0, x, y, r);
        c.addColorStop(0, A(0.085));
        c.addColorStop(1, A(0));
        cx.fillStyle = c;
        cx.fillRect(x - r, y - r, r * 2, r * 2);
      }
      cx.restore();
      for (const [n, amp, sp, al, lw, fr] of [[18, 3, 1.4, 0.08, 1, 0.045], [8, 6, 0.7, 0.055, 2.4, 0.02]]) {
        cx.strokeStyle = A(al);
        cx.lineWidth = lw;
        for (let k = 0; k < n; k++) {
          cx.beginPath();
          for (let x = 0; x <= W; x += 6) {
            const y = B.oy + (k + 0.5) * (W - B.oy) / n + Math.sin(x * fr + T * sp + k * 1.3) * amp * (cc.wx === "storm" ? 2.2 : 1);
            x ? cx.lineTo(x, y) : cx.moveTo(x, y);
          }
          cx.stroke();
        }
      }
      cx.fillStyle = "#fff";
      for (let k = 0; k < 34; k++) {
        const v2 = Math.sin(T * 2.3 + k * 12.9898) * 0.5 + 0.5;
        if (v2 > 0.9) {
          const x = k * 73.7 % W, y = B.oy + k * 41.3 % (W - B.oy), q2 = (v2 - 0.9) * 10;
          cx.globalAlpha = q2 * 0.75;
          cx.fillRect(x - 3 * q2, y, 6 * q2, 1);
          cx.fillRect(x, y - 3 * q2, 1, 6 * q2);
        }
      }
      cx.globalAlpha = 1;
      cx.strokeStyle = A(0.3);
      cx.lineWidth = 1;
      cx.beginPath();
      for (let i4 = 0; i4 <= SIZE; i4++) {
        const p = B.ox + i4 * B.cell, q2 = B.oy + i4 * B.cell;
        cx.moveTo(p, B.oy);
        cx.lineTo(p, W);
        cx.moveTo(B.ox, q2);
        cx.lineTo(W, q2);
      }
      cx.stroke();
      cx.strokeStyle = A(0.9);
      cx.lineWidth = 2;
      cx.shadowColor = A(1);
      cx.shadowBlur = 12;
      cx.strokeRect(B.ox, B.oy, W - B.ox, W - B.oy);
      cx.shadowBlur = 0;
      cx.fillStyle = A(0.8);
      cx.font = `${Math.max(9, B.cell * 0.36)}px sans-serif`;
      cx.textAlign = "center";
      cx.textBaseline = "middle";
      for (let i4 = 0; i4 < SIZE; i4++) {
        cx.fillText(L[i4], B.ox + (i4 + 0.5) * B.cell, B.oy * 0.5);
        cx.fillText(String(i4 + 1), B.ox * 0.5, B.oy + (i4 + 0.5) * B.cell);
      }
      if (sea_ && game.phase !== "over") {
        cx.save();
        cx.beginPath();
        cx.rect(B.ox, B.oy, W - B.ox, W - B.oy);
        cx.clip();
        const mx = B.ox + (W - B.ox) / 2, my = B.oy + (W - B.oy) / 2, R = W * 0.8, a0 = T * 1.1;
        cx.strokeStyle = A(0.1);
        for (let r = 1; r <= 4; r++) {
          cx.beginPath();
          cx.arc(mx, my, R / 4 * r * 0.62, 0, 6.283);
          cx.stroke();
        }
        for (let k = 0; k < 34; k++) {
          cx.fillStyle = A((1 - k / 34) * 0.2);
          cx.beginPath();
          cx.moveTo(mx, my);
          cx.arc(mx, my, R, a0 - (k + 1) * 0.04, a0 - k * 0.04);
          cx.closePath();
          cx.fill();
        }
        cx.strokeStyle = A(0.65);
        cx.lineWidth = 1.5;
        cx.beginPath();
        cx.moveTo(mx, my);
        cx.lineTo(mx + Math.cos(a0) * R, my + Math.sin(a0) * R);
        cx.stroke();
        cx.restore();
      }
      const v = cx.createRadialGradient(W / 2, W / 2, W * 0.35, W / 2, W / 2, W * 0.78);
      v.addColorStop(0, "rgba(0,0,0,0)");
      v.addColorStop(1, "rgba(0,0,0,.45)");
      cx.fillStyle = v;
      cx.fillRect(0, 0, W, W);
    };
    const ship = (B, s, o = {}) => {
      const { cx, cell } = B, len = s.cells.length, first = Math.min(...s.cells), r0 = Math.floor(first / SIZE), c0 = first % SIZE;
      const horiz = len > 1 ? Math.abs(s.cells[1] - s.cells[0]) === 1 : true, Lw = len * cell, Hh = cell, dead = !!o.sunk, nm = s.name, sub = nm === "Submarine", car = nm === "Carrier";
      const bob = dead ? 0 : Math.sin(T * 1.3 + first * 0.7) * cell * 0.014 * (cc.wx === "storm" ? 2.6 : 1), sinkE = o.sinkU == null ? 1 : o.sinkU;
      cx.save();
      cx.globalAlpha = o.alpha == null ? 1 : o.alpha;
      if (horiz) cx.translate(B.ox + c0 * cell, B.oy + r0 * cell + bob);
      else {
        cx.translate(B.ox + (c0 + 1) * cell - bob, B.oy + r0 * cell);
        cx.rotate(Math.PI / 2);
      }
      if (dead) {
        cx.translate(Lw / 2, Hh / 2);
        cx.rotate(0.05 + 0.22 * sinkE * (Math.sin(first) > 0 ? 1 : -1));
        cx.scale(1 - 0.08 * sinkE, 1 - 0.14 * sinkE);
        cx.globalAlpha *= 1 - 0.38 * sinkE;
        cx.translate(-Lw / 2, -Hh / 2);
        cx.fillStyle = `rgba(0,0,0,${0.34 * sinkE})`;
        cx.beginPath();
        cx.ellipse(Lw / 2, Hh / 2, Lw * (0.5 + 0.35 * sinkE), Hh * (0.62 + 0.45 * sinkE), 0, 0, 6.283);
        cx.fill();
      }
      const p = Hh * 0.09, t = car ? 0.07 : 0.13;
      const hull = sub ? () => {
        cx.beginPath();
        cx.moveTo(p, Hh * 0.5);
        cx.quadraticCurveTo(p, Hh * 0.2, Hh * 0.6, Hh * 0.2);
        cx.lineTo(Lw - Hh * 0.6, Hh * 0.2);
        cx.quadraticCurveTo(Lw - p, Hh * 0.25, Lw - p, Hh * 0.5);
        cx.quadraticCurveTo(Lw - p, Hh * 0.75, Lw - Hh * 0.6, Hh * 0.8);
        cx.lineTo(Hh * 0.6, Hh * 0.8);
        cx.quadraticCurveTo(p, Hh * 0.8, p, Hh * 0.5);
        cx.closePath();
      } : () => {
        cx.beginPath();
        cx.moveTo(p, Hh * (t + 0.12));
        cx.lineTo(Lw - Hh * 0.62, Hh * t);
        cx.quadraticCurveTo(Lw - p * 0.4, Hh * 0.5, Lw - Hh * 0.62, Hh * (1 - t));
        cx.lineTo(p, Hh * (1 - t - 0.12));
        cx.quadraticCurveTo(-p * 0.2, Hh * 0.5, p, Hh * (t + 0.12));
        cx.closePath();
      };
      if (!dead) {
        cx.save();
        cx.strokeStyle = "rgba(215,242,255,.2)";
        cx.lineWidth = Hh * 0.17;
        cx.lineJoin = "round";
        hull();
        cx.stroke();
        for (let k = 0; k < 3; k++) {
          const y = Hh * (0.34 + k * 0.16) + Math.sin(T * 3 + k) * 1.5;
          cx.strokeStyle = `rgba(215,242,255,${0.13 - k * 0.02})`;
          cx.lineWidth = 1.4;
          cx.beginPath();
          cx.moveTo(0, y);
          cx.lineTo(-Hh * (0.5 + 0.25 * Math.sin(T * 2 + k * 2) + k * 0.1), y + (k - 1) * 3);
          cx.stroke();
        }
        cx.restore();
      }
      cx.shadowColor = "rgba(0,0,0,.6)";
      cx.shadowBlur = 7;
      cx.shadowOffsetY = 2.5;
      const g = cx.createLinearGradient(0, 0, 0, Hh);
      if (sub) {
        g.addColorStop(0, dead ? "#4a3030" : "#46617a");
        g.addColorStop(0.5, dead ? "#2c1a1a" : "#26384a");
        g.addColorStop(1, dead ? "#180d0d" : "#101c28");
      } else {
        g.addColorStop(0, dead ? "#5a3c3c" : "#c3d4de");
        g.addColorStop(0.5, dead ? "#3a2424" : "#8499ab");
        g.addColorStop(1, dead ? "#241414" : "#4c6073");
      }
      cx.fillStyle = g;
      hull();
      cx.fill();
      cx.shadowBlur = 0;
      cx.shadowOffsetY = 0;
      cx.lineWidth = 1.4;
      cx.strokeStyle = o.edge || (dead ? "rgba(255,90,60,.7)" : A(0.9));
      hull();
      cx.stroke();
      const col = { dk: dead ? "#1a0e0e" : "#34444f", lt: dead ? "#6a4a4a" : "#a9bdca", deck: dead ? "#2a1818" : "#dce8ef" };
      const tur = (x, r) => {
        cx.fillStyle = col.dk;
        cx.beginPath();
        cx.arc(x, Hh / 2, r, 0, 6.283);
        cx.fill();
        cx.strokeStyle = col.lt;
        cx.lineWidth = 1;
        cx.stroke();
        cx.fillStyle = dead ? "#000" : "#141d25";
        cx.fillRect(x, Hh / 2 - r * 0.55, r * 2, r * 0.24);
        cx.fillRect(x, Hh / 2 + r * 0.31, r * 2, r * 0.24);
      };
      const radar = (x, y) => {
        if (dead) return;
        cx.save();
        cx.translate(x, y);
        cx.rotate(T * 3 + x);
        cx.strokeStyle = "#eaf7ff";
        cx.lineWidth = 1.3;
        cx.beginPath();
        cx.moveTo(-Hh * 0.11, 0);
        cx.lineTo(Hh * 0.11, 0);
        cx.stroke();
        cx.restore();
        cx.fillStyle = "#eaf7ff";
        cx.beginPath();
        cx.arc(x, y, 1.4, 0, 6.283);
        cx.fill();
      };
      const tower = (x, w, h) => {
        cx.fillStyle = col.deck;
        cx.fillRect(x, Hh * 0.5 - h / 2, w, h);
        cx.strokeStyle = "rgba(0,0,0,.5)";
        cx.lineWidth = 1;
        cx.strokeRect(x, Hh * 0.5 - h / 2, w, h);
      };
      cx.strokeStyle = "rgba(0,0,0,.22)";
      cx.lineWidth = 1;
      cx.beginPath();
      cx.moveTo(Hh * 0.35, Hh * 0.5);
      cx.lineTo(Lw - Hh * 0.8, Hh * 0.5);
      cx.stroke();
      if (car) {
        cx.fillStyle = dead ? "rgba(20,10,10,.6)" : "rgba(34,48,60,.6)";
        cx.fillRect(Hh * 0.45, Hh * 0.16, Lw - Hh * 1.55, Hh * 0.68);
        cx.setLineDash([Hh * 0.2, Hh * 0.14]);
        cx.strokeStyle = "rgba(255,255,255,.55)";
        cx.lineWidth = 1.2;
        cx.beginPath();
        cx.moveTo(Hh * 0.55, Hh * 0.5);
        cx.lineTo(Lw - Hh * 1.2, Hh * 0.5);
        cx.stroke();
        cx.setLineDash([]);
        cx.strokeStyle = "rgba(255,255,255,.35)";
        cx.beginPath();
        cx.moveTo(Hh * 0.8, Hh * 0.3);
        cx.lineTo(Lw - Hh * 1.3, Hh * 0.68);
        cx.stroke();
        tower(Lw * 0.62, Hh * 0.5, Hh * 0.2);
        radar(Lw * 0.62 + Hh * 0.25, Hh * 0.5);
        if (!dead) for (const px of [Hh * 0.85, Hh * 1.6, Lw * 0.45]) {
          cx.strokeStyle = "#c9d7e0";
          cx.lineWidth = 1.6;
          cx.beginPath();
          cx.moveTo(px, Hh * 0.7);
          cx.lineTo(px + Hh * 0.26, Hh * 0.7);
          cx.moveTo(px + Hh * 0.08, Hh * 0.6);
          cx.lineTo(px + Hh * 0.08, Hh * 0.8);
          cx.stroke();
        }
      } else if (nm === "Battleship") {
        tur(Hh * 0.72, Hh * 0.17);
        tur(Hh * 1.38, Hh * 0.17);
        tur(Lw - Hh * 1.4, Hh * 0.17);
        tower(Lw * 0.47, Hh * 0.4, Hh * 0.3);
        radar(Lw * 0.47 + Hh * 0.2, Hh * 0.5);
        cx.fillStyle = col.dk;
        cx.beginPath();
        cx.arc(Lw * 0.47 + Hh * 0.62, Hh * 0.5, Hh * 0.1, 0, 6.283);
        cx.fill();
      } else if (nm === "Cruiser") {
        tur(Hh * 0.66, Hh * 0.16);
        tur(Hh * 1.3, Hh * 0.15);
        tower(Lw * 0.5, Hh * 0.34, Hh * 0.26);
        radar(Lw * 0.5 + Hh * 0.17, Hh * 0.5);
        cx.strokeStyle = col.lt;
        cx.lineWidth = 1.2;
        cx.beginPath();
        cx.arc(Lw - Hh * 0.85, Hh * 0.5, Hh * 0.17, 0, 6.283);
        cx.stroke();
        cx.fillStyle = col.lt;
        cx.fillRect(Lw - Hh * 0.93, Hh * 0.46, Hh * 0.16, Hh * 0.08);
      } else if (sub) {
        cx.fillStyle = col.dk;
        cx.beginPath();
        cx.roundRect ? cx.roundRect(Lw * 0.42, Hh * 0.33, Hh * 0.55, Hh * 0.34, Hh * 0.12) : cx.rect(Lw * 0.42, Hh * 0.33, Hh * 0.55, Hh * 0.34);
        cx.fill();
        cx.strokeStyle = col.lt;
        cx.lineWidth = 1;
        cx.stroke();
        cx.beginPath();
        cx.moveTo(Lw * 0.42 + Hh * 0.38, Hh * 0.33);
        cx.lineTo(Lw * 0.42 + Hh * 0.38, Hh * 0.2);
        cx.stroke();
        cx.strokeStyle = "rgba(160,200,230,.35)";
        cx.beginPath();
        cx.moveTo(Hh * 0.7, Hh * 0.2);
        cx.lineTo(Hh * 0.55, Hh * 0.08);
        cx.moveTo(Hh * 0.7, Hh * 0.8);
        cx.lineTo(Hh * 0.55, Hh * 0.92);
        cx.stroke();
      } else {
        tur(Hh * 0.62, Hh * 0.15);
        cx.fillStyle = col.dk;
        cx.fillRect(Lw - Hh * 1.05, Hh * 0.36, Hh * 0.4, Hh * 0.28);
        cx.strokeStyle = col.lt;
        cx.lineWidth = 1;
        cx.strokeRect(Lw - Hh * 1.05, Hh * 0.36, Hh * 0.4, Hh * 0.28);
        tower(Lw * 0.45, Hh * 0.28, Hh * 0.22);
        radar(Lw * 0.45 + Hh * 0.14, Hh * 0.5);
      }
      cx.restore();
    };
    const fire = (cx, x, y, cell, i4) => {
      const f = 0.82 + 0.18 * Math.sin(T * 9 + i4 * 1.7), r = cell * 0.7;
      cx.save();
      cx.globalCompositeOperation = "lighter";
      const g = cx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, "rgba(255,225,140,.6)");
      g.addColorStop(1, "rgba(255,90,20,0)");
      cx.fillStyle = g;
      cx.beginPath();
      cx.arc(x, y, r, 0, 6.283);
      cx.fill();
      for (let k = 0; k < 3; k++) {
        const ph = i4 * 1.3 + k * 2.1, sw = Math.sin(T * 6 + ph) * cell * 0.08, h = cell * (0.52 + 0.2 * Math.sin(T * 11 + ph * 2)) * f, w = cell * (0.18 - k * 0.03), ox = (k - 1) * cell * 0.14, yb = y + cell * 0.14;
        const fg = cx.createLinearGradient(0, yb, 0, yb - h);
        fg.addColorStop(0, "rgba(255,205,90,.95)");
        fg.addColorStop(0.5, "rgba(255,100,20,.75)");
        fg.addColorStop(1, "rgba(200,30,0,0)");
        cx.fillStyle = fg;
        cx.beginPath();
        cx.moveTo(x + ox - w, yb);
        cx.quadraticCurveTo(x + ox - w, yb - h * 0.5, x + ox + sw, yb - h);
        cx.quadraticCurveTo(x + ox + w, yb - h * 0.5, x + ox + w, yb);
        cx.closePath();
        cx.fill();
      }
      cx.restore();
      cx.fillStyle = "rgba(18,6,2,.8)";
      cx.beginPath();
      cx.arc(x, y + cell * 0.12, cell * 0.1, 0, 6.283);
      cx.fill();
    };
    const miss = (cx, x, y, cell, i4) => {
      cx.strokeStyle = "rgba(210,240,255,.7)";
      cx.lineWidth = 1.5;
      cx.beginPath();
      cx.arc(x, y, cell * 0.16, 0, 6.283);
      cx.stroke();
      const u = (T * 0.5 + i4 * 0.137) % 1;
      cx.strokeStyle = `rgba(210,240,255,${0.35 * (1 - u)})`;
      cx.beginPath();
      cx.arc(x, y, cell * (0.16 + u * 0.3), 0, 6.283);
      cx.stroke();
      cx.fillStyle = "rgba(230,248,255,.9)";
      cx.beginPath();
      cx.arc(x, y, cell * 0.045, 0, 6.283);
      cx.fill();
    };
    const marks = (B, name, shots) => {
      const cx = B.cx;
      for (const [i4, v] of shots) {
        if (hidden[name].has(i4)) continue;
        const p = pos(B, i4), hit = typeof v === "object" ? v.hit : v;
        hit ? fire(cx, p.x, p.y, B.cell, i4) : miss(cx, p.x, p.y, B.cell, i4);
      }
    };
    const drawFx = (B, name) => {
      const cx = B.cx;
      cx.save();
      cx.globalCompositeOperation = "lighter";
      for (const f of fx) {
        if (f.b !== name || f.t < 0) continue;
        const u = Math.min(1, f.t / f.d);
        if (f.k === "ring") {
          cx.strokeStyle = `rgba(${f.c},${(1 - u) * 0.85})`;
          cx.lineWidth = 3 * (1 - u) + 0.5;
          cx.beginPath();
          cx.arc(f.x, f.y, f.r * (1 - Math.pow(1 - u, 2)), 0, 6.283);
          cx.stroke();
        } else if (f.k === "flash") {
          const g = cx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r);
          g.addColorStop(0, `rgba(255,250,220,${(1 - u) * 0.95})`);
          g.addColorStop(1, "rgba(255,150,40,0)");
          cx.fillStyle = g;
          cx.beginPath();
          cx.arc(f.x, f.y, f.r, 0, 6.283);
          cx.fill();
        } else if (f.k === "shell") {
          const at = (v) => ({ x: f.from.x + (f.to.x - f.from.x) * v, y: f.from.y + (f.to.y - f.from.y) * v - Math.sin(Math.PI * v) * f.arc }), pt = at(u), sc = 1 + Math.sin(Math.PI * u) * 1.1;
          cx.lineCap = "round";
          for (let j = 5; j >= 1; j--) {
            const a = at(Math.max(0, u - j * 0.05)), b2 = at(Math.max(0, u - (j - 1) * 0.05));
            cx.strokeStyle = `rgba(255,${190 - j * 12},90,${0.75 - j * 0.12})`;
            cx.lineWidth = (6 - j) * sc * 0.9;
            cx.beginPath();
            cx.moveTo(a.x, a.y);
            cx.lineTo(b2.x, b2.y);
            cx.stroke();
          }
          const gl = cx.createRadialGradient(pt.x, pt.y, 0, pt.x, pt.y, 12 * sc);
          gl.addColorStop(0, "rgba(255,240,200,.9)");
          gl.addColorStop(1, "rgba(255,150,60,0)");
          cx.fillStyle = gl;
          cx.beginPath();
          cx.arc(pt.x, pt.y, 12 * sc, 0, 6.283);
          cx.fill();
          cx.fillStyle = "#fff";
          cx.beginPath();
          cx.arc(pt.x, pt.y, 2.6 * sc, 0, 6.283);
          cx.fill();
        } else if (f.k === "column") {
          const h = f.h * Math.sin(Math.PI * Math.min(1, u * 1.15)), w = B.cell * 0.28 * (1 - u * 0.35), gg = cx.createLinearGradient(0, f.y, 0, f.y - h);
          gg.addColorStop(0, "rgba(235,250,255,.85)");
          gg.addColorStop(1, "rgba(160,215,255,0)");
          cx.fillStyle = gg;
          cx.beginPath();
          cx.moveTo(f.x - w, f.y);
          cx.quadraticCurveTo(f.x - w * 0.7, f.y - h * 0.8, f.x, f.y - h);
          cx.quadraticCurveTo(f.x + w * 0.7, f.y - h * 0.8, f.x + w, f.y);
          cx.closePath();
          cx.fill();
          cx.beginPath();
          cx.ellipse(f.x, f.y, B.cell * 0.4 * (1 - u * 0.4), B.cell * 0.14, 0, 0, 6.283);
          cx.fill();
        } else if (f.k === "tint") {
          cx.fillStyle = `rgba(${f.c},${(1 - u) * 0.24})`;
          cx.fillRect(0, 0, B.W, B.W);
        }
      }
      for (const p of parts) {
        if (p.b !== name) continue;
        const u = p.t / p.max;
        if (p.k === "fire") {
          if (u < 0.55) {
            cx.fillStyle = `rgba(255,${Math.round(210 - u * 260)},${Math.round(90 - u * 90)},${1 - u})`;
            cx.beginPath();
            cx.arc(p.x, p.y, p.s * (1 - u * 0.5), 0, 6.283);
            cx.fill();
          }
        } else if (p.k === "spark" || p.k === "ember") {
          cx.fillStyle = `hsla(${p.h},100%,65%,${1 - u})`;
          cx.beginPath();
          cx.arc(p.x, p.y, p.s, 0, 6.283);
          cx.fill();
        } else if (p.k === "drop") {
          cx.fillStyle = `rgba(210,240,255,${1 - u})`;
          cx.beginPath();
          cx.arc(p.x, p.y, p.s, 0, 6.283);
          cx.fill();
        }
      }
      cx.restore();
      cx.save();
      for (const p of parts) {
        if (p.b === name && p.k === "chunk") {
          const u = p.t / p.max;
          cx.save();
          cx.translate(p.x, p.y);
          cx.rotate(p.rot + p.vr * p.t);
          cx.fillStyle = `rgba(38,38,46,${1 - u})`;
          cx.fillRect(-p.s, -p.s * 0.6, p.s * 2, p.s * 1.2);
          cx.restore();
        }
      }
      for (const p of parts) {
        if (p.b !== name) continue;
        const u = p.t / p.max;
        if (p.k === "fire" && u >= 0.55 || p.k === "smoke") {
          cx.fillStyle = `rgba(70,74,84,${(1 - u) * 0.45})`;
          cx.beginPath();
          cx.arc(p.x, p.y, p.s * (1 + u * 1.4), 0, 6.283);
          cx.fill();
        }
      }
      for (const f of fx) if (f.b === name && f.k === "text" && f.t >= 0) {
        const u = f.t / f.d, sc = 0.6 + Math.min(1, u * 5) * 0.4;
        cx.globalAlpha = Math.min(1, (1 - u) * 2.2);
        cx.font = `bold ${f.size * sc}px sans-serif`;
        cx.textAlign = "center";
        cx.textBaseline = "middle";
        cx.lineWidth = 4;
        cx.strokeStyle = "rgba(0,0,0,.7)";
        cx.fillStyle = f.col;
        cx.shadowColor = f.col;
        cx.shadowBlur = 14;
        const y = f.y - u * 26;
        cx.strokeText(f.str, f.x, y);
        cx.fillText(f.str, f.x, y);
      }
      cx.restore();
    };
    const camApply = (B, name) => {
      const c = cam[name];
      if (!c) return;
      const u = (RT - c.t0) / c.d;
      if (u >= 1) {
        cam[name] = null;
        return;
      }
      const z = 1 + (c.z - 1) * Math.min(1, Math.sin(Math.PI * u) * 1.7);
      B.cx.translate(c.x, c.y);
      B.cx.scale(z, z);
      B.cx.translate(-c.x, -c.y);
    };
    const drawFleet = () => {
      const B = fleet, cx = B.cx;
      cx.save();
      const k = shake * B.cell * 0.28;
      if (k) cx.translate(rnd2(-k, k), rnd2(-k, k));
      camApply(B, "fleet");
      water(B, false);
      const list = placing() ? ui.draft : game.ships;
      for (const s of list) {
        if (ui.drag && ui.drag.cand && ui.drag.ship.name === s.name) continue;
        ship(B, s, { sunk: game.sunkMine.includes(s.name) && !sinkWait.has(s.name), sinkU: sinking.has(s.name) ? Math.min(1, (RT - sinking.get(s.name)) / 2.6) : void 0, edge: ui.bad && ui.bad.name === s.name && T < ui.bad.until ? "#ff4d5e" : null });
      }
      if (ui.drag && ui.drag.cand) ship(B, { name: ui.drag.ship.name, cells: ui.drag.cand }, { alpha: 0.88, edge: ui.drag.ok ? "#5dff8f" : "#ff4d5e" });
      marks(B, "fleet", game.shotsAtMe);
      drawFx(B, "fleet");
      cx.restore();
    };
    const drawSea = () => {
      const B = sea, cx = B.cx;
      cx.save();
      const k = shake * B.cell * 0.28;
      if (k) cx.translate(rnd2(-k, k), rnd2(-k, k));
      camApply(B, "sea");
      water(B, true);
      if (game.phase === "over" && game.theirShips) for (const s of game.theirShips) ship(B, s, { alpha: 0.75, sunk: game.sunkTheirs.includes(s.name) });
      marks(B, "sea", game.myShots);
      if (game.myTurn && ui.aim >= 0 && !game.myShots.has(ui.aim)) {
        const p = pos(B, ui.aim), r = B.cell * 0.55, pulse = 1 + 0.08 * Math.sin(T * 8);
        cx.strokeStyle = A(0.9);
        cx.lineWidth = 2;
        cx.shadowColor = A(1);
        cx.shadowBlur = 10;
        cx.fillStyle = A(0.12);
        cx.fillRect(B.ox, p.y - B.cell / 2, B.W - B.ox, B.cell);
        cx.fillRect(p.x - B.cell / 2, B.oy, B.cell, B.W - B.oy);
        for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
          cx.beginPath();
          cx.moveTo(p.x + sx * r * pulse, p.y + sy * r * 0.45 * pulse);
          cx.lineTo(p.x + sx * r * pulse, p.y + sy * r * pulse);
          cx.lineTo(p.x + sx * r * 0.45 * pulse, p.y + sy * r * pulse);
          cx.stroke();
        }
        cx.beginPath();
        cx.arc(p.x, p.y, 3, 0, 6.283);
        cx.fillStyle = A(1);
        cx.fill();
        cx.shadowBlur = 0;
      }
      if (game.pending) {
        const p = pos(B, game.pending.i), u = T * 2 % 1;
        cx.strokeStyle = A(1 - u);
        cx.lineWidth = 2;
        cx.beginPath();
        cx.arc(p.x, p.y, B.cell * (0.2 + u * 0.6), 0, 6.283);
        cx.stroke();
      }
      drawFx(B, "sea");
      cx.restore();
    };
    const drawAll = () => {
      if (!placing()) drawSea();
      drawFleet();
    };
    const update = (dt) => {
      for (const f of fx) {
        f.t += dt;
        if (f.done && f.t >= f.d && !f.fired) {
          f.fired = true;
          f.done();
        }
      }
      for (let i4 = fx.length - 1; i4 >= 0; i4--) if (fx[i4].t >= fx[i4].d) fx.splice(i4, 1);
      for (const p of parts) {
        p.t += dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        if (p.k === "drop") p.vy += 260 * dt;
        else if (p.k === "spark") {
          p.vy += 70 * dt;
          p.vx *= 0.985;
        } else if (p.k === "fire") {
          p.vy -= 30 * dt;
          p.vx *= 0.97;
        } else if (p.k === "smoke") {
          p.vy -= 12 * dt;
          p.vx += Math.sin(T * 3 + p.x) * 6 * dt;
        } else if (p.k === "chunk") p.vy += 320 * dt;
        else if (p.k === "ember") {
          p.vy -= 10 * dt;
          p.vx *= 0.99;
        }
      }
      for (let i4 = parts.length - 1; i4 >= 0; i4--) if (parts[i4].t >= parts[i4].max) parts.splice(i4, 1);
      if (parts.length > 700) parts.splice(0, parts.length - 700);
      if (parts.length < 260) {
        const burn = (B, name, m) => {
          for (const [i4, v] of m) {
            if (!(typeof v === "object" ? v.hit : v) || hidden[name].has(i4)) continue;
            if (Math.random() < dt * 2.2) {
              const p = pos(B, i4);
              parts.push({ b: name, k: "smoke", x: p.x + rnd2(-4, 4), y: p.y - 3, vx: rnd2(-6, 6), vy: -14, t: 0, max: rnd2(1, 1.8), s: B.cell * 0.12 });
            }
          }
        };
        burn(sea, "sea", game.myShots);
        burn(fleet, "fleet", game.shotsAtMe);
      }
      for (const [nm, t0] of sinking) {
        if (RT - t0 > 2.6) continue;
        const sh = game.ships.find((q2) => q2.name === nm);
        if (sh && Math.random() < dt * 16) {
          const p = pos(fleet, sh.cells[Math.floor(Math.random() * sh.cells.length)]);
          parts.push({ b: "fleet", k: Math.random() < 0.5 ? "smoke" : "ember", x: p.x + rnd2(-5, 5), y: p.y + rnd2(-5, 5), vx: rnd2(-10, 10), vy: -rnd2(14, 60), t: 0, max: rnd2(0.8, 1.6), s: fleet.cell * 0.14, h: rnd2(20, 45) });
        }
      }
      shake = Math.max(0, shake - dt * 2.2);
      if (ui.celebrate > T && Math.random() < dt * 3.2) firework();
    };
    const frame = (ts) => {
      raf = requestAnimationFrame(frame);
      if (!root.isConnected) {
        cancelAnimationFrame(raf);
        return;
      }
      if (document.hidden) {
        last = ts;
        return;
      }
      const raw = Math.min(0.05, (ts - last) / 1e3 || 0.016);
      last = ts;
      RT += raw;
      const dt = raw * (RT < slowUntil ? 0.3 : 1);
      T += dt;
      if (T - colorAt > 1.5) {
        colorAt = T;
        const v = getComputedStyle(root).getPropertyValue("--ac");
        AC = rgb(v);
        if (!ownCC) {
          const bx = root.querySelector(".bsx");
          bx.style.setProperty("--a", `rgb(${AC})`);
          bx.style.setProperty("--ar", AC.join(","));
        }
      }
      if (ui.aim !== lastAim) {
        lastAim = ui.aim;
        cc.stat("TARGET", ui.aim >= 0 ? coord(ui.aim) : "--");
      }
      update(dt);
      drawAll();
    };
    const mouseLike = (e) => e.pointerType === "mouse";
    sea.cv.onpointerdown = (e) => {
      snd.unlock();
      if (!game.myTurn) return;
      try {
        sea.cv.setPointerCapture(e.pointerId);
      } catch (x) {
      }
      ui.down = true;
      ui.aim = cellAt(sea, e).i;
      e.preventDefault();
    };
    sea.cv.onpointermove = (e) => {
      if (ui.down || mouseLike(e)) ui.aim = cellAt(sea, e).i;
    };
    sea.cv.onpointerup = (e) => {
      if (!ui.down) return;
      ui.down = false;
      const c = cellAt(sea, e).i;
      if (c >= 0 && c === ui.aim && game.myTurn && !game.myShots.has(c)) game.fire(c);
      if (!mouseLike(e)) ui.aim = -1;
    };
    sea.cv.onpointercancel = sea.cv.onpointerleave = () => {
      ui.down = false;
      ui.aim = -1;
    };
    const fits = (r, c, len, h, others) => {
      if (r < 0 || c < 0 || (h ? c + len > SIZE || r >= SIZE : r + len > SIZE || c >= SIZE)) return false;
      const cs = Array.from({ length: len }, (_, k) => h ? idx2(r, c + k) : idx2(r + k, c));
      return cs.every((x) => !others.some((s) => s.cells.includes(x))) ? cs : false;
    };
    const isH = (s) => s.cells.length < 2 || Math.abs(s.cells[1] - s.cells[0]) === 1;
    fleet.cv.onpointerdown = (e) => {
      snd.unlock();
      if (!placing()) return;
      const q2 = cellAt(fleet, e);
      if (q2.i < 0) return;
      const s = ui.draft.find((x) => x.cells.includes(q2.i));
      if (!s) return;
      e.preventDefault();
      try {
        fleet.cv.setPointerCapture(e.pointerId);
      } catch (x) {
      }
      const f = Math.min(...s.cells);
      ui.drag = { ship: s, offR: q2.r - Math.floor(f / SIZE), offC: q2.c - f % SIZE, x: e.clientX, y: e.clientY, moved: false, cand: null, ok: false };
    };
    fleet.cv.onpointermove = (e) => {
      const d = ui.drag;
      if (!d) return;
      if (Math.hypot(e.clientX - d.x, e.clientY - d.y) > 6) d.moved = true;
      if (!d.moved) return;
      const q2 = cellAt(fleet, e), len = d.ship.cells.length, h = isH(d.ship), others = ui.draft.filter((s) => s !== d.ship), r = q2.r - d.offR, c = q2.c - d.offC;
      const cs = fits(r, c, len, h, others), cl = (v, m) => Math.min(m, Math.max(0, v)), rr = cl(r, h ? SIZE - 1 : SIZE - len), cc2 = cl(c, h ? SIZE - len : SIZE - 1);
      d.ok = !!cs;
      d.cand = cs || Array.from({ length: len }, (_, k) => h ? idx2(rr, cc2 + k) : idx2(rr + k, cc2));
    };
    fleet.cv.onpointerup = () => {
      const d = ui.drag;
      ui.drag = null;
      if (!d) return;
      const s = d.ship, len = s.cells.length, h = isH(s), others = ui.draft.filter((x) => x !== s);
      if (d.moved) {
        if (d.ok && d.cand) {
          s.cells = d.cand;
          sfx("ping");
        } else ui.bad = { name: s.name, until: T + 0.4 };
      } else {
        const f = Math.min(...s.cells);
        let r = Math.floor(f / SIZE), c = f % SIZE;
        const nh = !h;
        if (nh && c + len > SIZE) c = SIZE - len;
        if (!nh && r + len > SIZE) r = SIZE - len;
        const cs = fits(r, c, len, nh, others);
        if (cs) {
          s.cells = cs;
          sfx("ping");
        } else ui.bad = { name: s.name, until: T + 0.4 };
      }
      sync();
    };
    fleet.cv.onpointercancel = () => {
      ui.drag = null;
    };
    root.onclick = (e) => {
      snd.unlock();
      const b = e.target.closest("button");
      if (!b) return;
      if (b.classList.contains("bsx-mute")) {
        snd.toggle();
        return sync();
      }
      const a = b.dataset.a;
      if (a === "shuf") {
        ui.draft = randomFleet(game.rng);
        sfx("ping");
        sync();
      } else if (a === "go") {
        if (game.setFleet(ui.draft)) game.ready();
      } else if (a === "quit") {
        if (confirm("Give up this game?")) game.quit();
      } else if (a === "close") opts.onClose && opts.onClose();
      else if (a === "again") opts.onAgain && opts.onAgain();
    };
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(() => {
      if (host.clientWidth !== lastW || window.innerHeight !== lastH) layout();
    }) : null;
    ro && ro.observe(host);
    const nudger = setInterval(() => {
      if (game.pending || game.phase === "waiting" || game.phase === "over" && game.winner === "them") game.nudge();
    }, 8e3);
    cc.onLog = () => sfx("radio");
    cc.onLightning = () => sfx("thunder");
    cc.ambient([["SONAR", "Sweeping sector 7. All quiet."], ["ENGINE", "Reactor holding at 94 percent."], ["OPS", "Satellite link secure. Encryption nominal."], ["LOOKOUT", "Visibility good. No contacts on the horizon."], ["NAV", "Holding course. Sea state three."]]);
    if (opts.weather !== false) cc.weather(opts.weather || pick(["clear", "night", "storm"]));
    say("FLEET CMD", "Deploy your fleet, captain. Drag ships into position.", "info");
    const onWin = () => {
      if (window.innerHeight !== lastH) layout();
    };
    window.addEventListener("resize", onWin);
    layout();
    sync();
    raf = requestAnimationFrame(frame);
    return { destroy() {
      clearInterval(nudger);
      cancelAnimationFrame(raf);
      ro && ro.disconnect();
      root.onclick = null;
      snd.amb(false);
      window.removeEventListener("resize", onWin);
      if (ownCC) cc.destroy();
      else host.innerHTML = "";
      game.onEvent = prevEvent;
      game.onChange = prevChange;
    }, layout, sync, boards, fx, parts, cc };
  }

  // src/backup.js
  var backup_exports = {};
  __export(backup_exports, {
    _makeLegacy: () => _makeLegacy,
    acctTag: () => acctTag,
    b64: () => b643,
    download: () => download,
    fileName: () => fileName,
    findBackups: () => findBackups,
    fingerprint: () => fingerprint,
    folderState: () => folderState,
    integrity: () => integrity,
    ledState: () => ledState,
    makeBackup: () => makeBackup,
    peek: () => peek,
    readBackup: () => readBackup,
    restoreFresh: () => restoreFresh,
    restoreMerge: () => restoreMerge,
    snapshot: () => snapshot,
    writeToFolder: () => writeToFolder
  });
  var ENC = "transmit-enc";
  var ITER = 6e5;
  var KEEP = 7;
  var MAGIC = [84, 88, 66, 75];
  var enc = new TextEncoder();
  var dec = new TextDecoder();
  var DATED = /^transmit-backup-(?:[a-z0-9]{6,12}-)?\d{4}-\d\d-\d\d\.json$/;
  var acctTag = (npub) => npub ? String(npub).slice(5, 13) : "";
  var tagOfName = (n) => (n.match(/^transmit-backup-([a-z0-9]{6,12})-\d{4}-/) || [])[1] || "";
  var b643 = (u8) => {
    let s = "";
    for (let i4 = 0; i4 < u8.length; i4 += 32768) s += String.fromCharCode(...u8.subarray(i4, i4 + 32768));
    return btoa(s);
  };
  var unb642 = (t) => Uint8Array.from(atob(t), (c) => c.charCodeAt(0));
  async function aesKey(secret, salt, usage) {
    const km = await crypto.subtle.importKey("raw", enc.encode(String(secret)), "PBKDF2", false, ["deriveKey"]);
    return crypto.subtle.deriveKey({ name: "PBKDF2", salt, iterations: ITER, hash: "SHA-256" }, km, { name: "AES-GCM", length: 256 }, false, usage);
  }
  var pipe = async (bytes, stream2) => new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(stream2)).arrayBuffer());
  var sha2 = async (text) => [...new Uint8Array(await crypto.subtle.digest("SHA-256", enc.encode(text)))].map((x) => x.toString(16).padStart(2, "0")).join("");
  var integrity = (contacts, msgs) => sha2(JSON.stringify([contacts, msgs]));
  async function snapshot() {
    const [id, settings, lastSync, contacts, msgs, profile, tomb, guideMade] = await Promise.all([metaGet("id"), metaGet("settings"), metaGet("lastSync"), contactsAll(), msgsAll(), metaGet("profile"), metaGet("tomb"), metaGet("guideMade")]);
    const acct = await metaGet("acct") || null;
    return { app: "transmit", v: 4, acct, at: Math.floor(Date.now() / 1e3), id, settings: settings || {}, lastSync: lastSync || 0, profile: profile || null, tomb: tomb || {}, guideMade: !!guideMade, contacts, msgs, check: await integrity(contacts, msgs) };
  }
  function peek(bytes) {
    bytes = new Uint8Array(bytes);
    if (bytes.length > 8 && MAGIC.every((b, i4) => bytes[i4] === b)) return bytes[4] === 1 ? "unsupported" : bytes[5] === 1 ? "password" : "plain";
    const head2 = dec.decode(bytes.subarray(0, 400));
    if (/"app"\s*:\s*"transmit-enc"/.test(head2)) return "password";
    if (/"app"\s*:\s*"transmit"/.test(head2)) return "plain";
    return null;
  }
  async function makeBackup(opts = {}) {
    const password = typeof opts === "string" ? opts : opts.password;
    const snap = await snapshot();
    if (!snap.id) throw new Error("No account to back up yet.");
    const text = JSON.stringify(snap), counts = { contacts: snap.contacts.length, msgs: snap.msgs.length, pics: snap.msgs.filter((m) => m.kind === "img" && m.data).length, voice: snap.msgs.filter((m) => m.kind === "voice" && m.audio).length, files: snap.msgs.filter((m) => m.kind === "file" && m.data).length };
    if (!password) return { bytes: enc.encode(text), counts };
    const salt = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12));
    const ct = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv }, await aesKey(password, salt, ["encrypt"]), enc.encode(text)));
    return { bytes: enc.encode(JSON.stringify({ app: ENC, v: 1, kdf: "PBKDF2-SHA256", iter: ITER, salt: b643(salt), iv: b643(iv), data: b643(ct) })), counts };
  }
  async function readLegacy(bytes, secret, kind) {
    let plain;
    if (kind === "plain") plain = bytes.slice(6);
    else {
      if (!secret) throw new Error("This backup has a PIN. Type it to open it.");
      const head2 = bytes.slice(0, 6);
      try {
        plain = new Uint8Array(await crypto.subtle.decrypt({ name: "AES-GCM", iv: bytes.slice(22, 34), additionalData: head2 }, await aesKey(secret, bytes.slice(6, 22), ["decrypt"]), bytes.slice(34)));
      } catch (e) {
        throw new Error("Wrong PIN, or the file is damaged.");
      }
    }
    try {
      return JSON.parse(dec.decode(await pipe(plain, new DecompressionStream("gzip"))));
    } catch (e) {
      throw new Error("The backup file is damaged.");
    }
  }
  async function readBackup(bytes, secret) {
    bytes = new Uint8Array(bytes);
    const kind = peek(bytes);
    if (!kind) throw new Error("That is not a Transmit backup file.");
    if (kind === "unsupported") throw new Error("This backup was made by an early test version and can no longer be opened. Make a new backup from the current version.");
    let snap;
    if (bytes[0] === MAGIC[0] && MAGIC.every((b, i4) => bytes[i4] === b)) snap = await readLegacy(bytes, secret, kind);
    else {
      let text = dec.decode(bytes);
      if (kind === "password") {
        if (!secret) throw new Error("This backup has a PIN. Type it to open it.");
        try {
          const j = JSON.parse(text);
          text = dec.decode(await crypto.subtle.decrypt({ name: "AES-GCM", iv: unb642(j.iv) }, await aesKey(secret, unb642(j.salt), ["decrypt"]), unb642(j.data)));
        } catch (e) {
          throw new Error("Wrong PIN, or the file is damaged.");
        }
      }
      try {
        snap = JSON.parse(text);
      } catch (e) {
        throw new Error("The backup file is damaged.");
      }
    }
    if (!snap || snap.app !== "transmit" || !snap.id) throw new Error("This file is not a complete Transmit backup.");
    if (snap.check && await integrity(snap.contacts || [], snap.msgs || []) !== snap.check) throw new Error("The backup file is damaged or incomplete (its checksum does not match). Try an older backup.");
    return snap;
  }
  async function _makeLegacy(password) {
    const snap = await snapshot(), plain = await pipe(enc.encode(JSON.stringify(snap)), new CompressionStream("gzip"));
    if (!password) {
      const o2 = new Uint8Array(6 + plain.length);
      o2.set([...MAGIC, 2, 0]);
      o2.set(plain, 6);
      return o2;
    }
    const salt = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12)), head2 = new Uint8Array([...MAGIC, 2, 1]);
    const ct = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv, additionalData: head2 }, await aesKey(password, salt, ["encrypt"]), plain));
    const o = new Uint8Array(34 + ct.length);
    o.set(head2);
    o.set(salt, 6);
    o.set(iv, 22);
    o.set(ct, 34);
    return o;
  }
  async function restoreFresh(snap) {
    await metaSet("id", snap.id);
    if (snap.settings) await metaSet("settings", snap.settings);
    await metaSet("lastSync", snap.lastSync || snap.at);
    if (snap.profile) await metaSet("profile", snap.profile);
    if (snap.tomb) await metaSet("tomb", snap.tomb);
    if (snap.guideMade) await metaSet("guideMade", true);
    await bulk("contacts", snap.contacts);
    await bulk("msgs", snap.msgs);
  }
  async function restoreMerge(snap) {
    const have = new Map((await contactsAll()).map((c) => [c.pk, c]));
    const add2 = [];
    let newC = 0;
    for (const c of snap.contacts) {
      const h = have.get(c.pk);
      if (!h) {
        add2.push(c);
        newC++;
      } else if (h.status === "unknown" && c.status === "known") add2.push({ ...h, name: c.name, status: "known", pin: h.pin || c.pin });
    }
    await bulk("contacts", add2);
    if (snap.tomb) {
      const t = await metaGet("tomb") || {};
      for (const [k, v] of Object.entries(snap.tomb)) t[k] = Math.max(t[k] || 0, v);
      await metaSet("tomb", t);
    }
    if (snap.profile && !(await metaGet("profile"))?.name) await metaSet("profile", snap.profile);
    let newM = 0, pics = 0, voice = 0, files = 0;
    for (const m of snap.msgs) if (await msgAdd(m)) {
      newM++;
      if (m.kind === "img" && m.data) pics++;
      if (m.kind === "voice" && m.audio) voice++;
      if (m.kind === "file" && m.data) files++;
    }
    return { newC, newM, pics, voice, files };
  }
  function download(bytes, name) {
    if (window.TxAndroid && window.TxAndroid.saveFile) {
      if (/^transmit-backup-/.test(name) && window.TxAndroid.saveBackup) window.TxAndroid.saveBackup(name, b643(bytes), 7);
      else window.TxAndroid.saveFile(name, "application/json", b643(bytes));
      return;
    }
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([bytes], { type: "application/json" }));
    a.download = name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 4e3);
  }
  var fileName = (d = /* @__PURE__ */ new Date(), tag = "") => `transmit-backup-${tag ? tag + "-" : ""}${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}.json`;
  async function ownedBy(dir, n, tag, myId) {
    const t = tagOfName(n);
    if (t) return t === tag;
    try {
      const f = await (await dir.getFileHandle(n)).getFile();
      if (peek(new Uint8Array(await f.slice(0, 400).arrayBuffer())) !== "plain") return false;
      return JSON.stringify(JSON.parse(await f.text()).id) === JSON.stringify(myId);
    } catch (e) {
      return false;
    }
  }
  async function writeToFolder(dir, password, keep = KEEP) {
    const { bytes, counts } = await makeBackup({ password });
    const tag = acctTag(await metaGet("acct")), name = fileName(/* @__PURE__ */ new Date(), tag), fh = await dir.getFileHandle(name, { create: true });
    const w = await fh.createWritable();
    await w.write(bytes);
    await w.close();
    const names = [], myId = await metaGet("id"), dateOf = (n) => (n.match(/(\d{4}-\d\d-\d\d)\.json$/) || [])[1] || "";
    for await (const [n] of dir.entries()) if (DATED.test(n) && await ownedBy(dir, n, tag, myId)) names.push(n);
    names.sort((x, y) => dateOf(y).localeCompare(dateOf(x)) || (y < x ? -1 : 1));
    for (const n of names.slice(keep)) {
      try {
        await dir.removeEntry(n);
      } catch (e) {
      }
    }
    if (password) {
      for (const n of names.slice(0, keep)) {
        if (n === name) continue;
        try {
          const t = await (await dir.getFileHandle(n)).getFile();
          if (peek(new Uint8Array(await t.slice(0, 400).arrayBuffer())) === "plain") await dir.removeEntry(n);
        } catch (e) {
        }
      }
    }
    return { name, bytes: bytes.length, counts };
  }
  async function fingerprint() {
    const [cs, n, s] = await Promise.all([contactsAll(), msgCount(), metaGet("settings")]);
    const str = n + "|" + JSON.stringify(s || {}) + "|" + cs.map((c) => c.pk.slice(0, 6) + c.name + (c.pin ? 1 : 0) + (c.read || 0) + c.status).join(",");
    let h = 5381;
    for (let i4 = 0; i4 < str.length; i4++) h = (h << 5) + h + str.charCodeAt(i4) | 0;
    return String(h);
  }
  async function folderState(dir) {
    if (!dir) return "none";
    try {
      return await dir.queryPermission({ mode: "readwrite" }) === "granted" ? "ok" : "lapsed";
    } catch (e) {
      return "lapsed";
    }
  }
  function ledState(stat, folder) {
    const now4 = Math.floor(Date.now() / 1e3), age = stat?.at ? (now4 - stat.at) / 86400 : null;
    if (age === null) return { c: "r", t: "NO BACKUP YET" };
    if (folder === "lapsed") return { c: "a", t: "BACKUP FOLDER NEEDS PERMISSION" };
    if (age > 14) return { c: "r", t: "LAST BACKUP OVER 2 WEEKS AGO" };
    if (age > 3 && folder !== "ok") return { c: "a", t: "LAST BACKUP " + Math.floor(age) + " DAYS AGO" };
    return { c: "g", t: age < 1 / 24 / 6 ? "BACKED UP JUST NOW" : age < 1 ? "BACKED UP TODAY" : "BACKED UP " + Math.floor(age) + " DAYS AGO" };
  }
  async function findBackups(dir) {
    const out = [];
    let n = 0;
    for await (const [name, h] of dir.entries()) {
      if (h.kind !== "file") continue;
      if (++n > 300) break;
      try {
        const f = await h.getFile();
        if (f.size < 200 || f.size > 4e8) continue;
        const kind = peek(new Uint8Array(await f.slice(0, 400).arrayBuffer()));
        if (!kind || kind === "unsupported") continue;
        out.push({ name, file: f, kind, at: f.lastModified, size: f.size, acct: tagOfName(name) });
      } catch (e) {
      }
    }
    return out.sort((a, b) => b.at - a.at);
  }

  // src/guide.js
  var guide_exports = {};
  __export(guide_exports, {
    GUIDE_PK: () => GUIDE_PK,
    QUICK: () => QUICK,
    WELCOME: () => WELCOME,
    answer: () => answer
  });
  var GUIDE_PK = "guide";
  var QUICK = ["How do I add someone?", "What is my address?", "How do I back up?", "Voice, paging and shortcuts", "Is it private?", "Reply, edit and react", "Mute and do not disturb", "Skins and lettering"];
  var WELCOME = [
    "Welcome to Transmit. I am the built-in guide. I live only on this device, so nothing I say ever leaves it.",
    "Transmit is a private communicator: no accounts and no server. You reach people by trading addresses.",
    'Ask me anything about the app, or tap a button below. Start with "What is my address?"'
  ];
  var FALLBACK = "I only know about Transmit. Tap a button below, or ask about: adding people, your address, backup and restore, voice, paging, shortcuts, replies and edits, mute, read ticks, privacy, skins.";
  function answer(q2, ctx2 = {}) {
    const t = String(q2 || "").toLowerCase();
    const has = (...w) => w.some((x) => new RegExp("\\b" + x.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).test(t));
    if (has("address", "npub", "my id", "who am i", "share")) return `Your address is:
${ctx2.npub || "(open Settings to see it)"}
Share it with people you want to hear from. It is safe to share: it cannot be used to read your messages. They add it with New chat, and you add theirs the same way.`;
    if (has("qr", "scan", "install", "phone")) return "On a phone: open the link https://dumbdonkey.fyi/transmit/ (or scan the QR code in Settings, under Share Transmit), then use your browser menu and choose Add to Home screen. To invite someone: press New, show them the QR code and they scan it with their camera. In Settings, Update this app loads the newest version in one tap.";
    if (has("photo", "picture", "screenshot", "image", "file", "attach", "paste", "pdf")) return "To send a screenshot: copy it, click in the message box and paste (Ctrl+V). To send a picture or a file: press Attach, or drag it onto the chat. You get a preview first and can add a message. Pictures are shrunk automatically. Other files can be up to 600 KB. The other person presses Save on a file; Transmit never opens files by itself. Keep patient details out of Transmit for now.";
    if (has("group", "groups", "team chat")) return "To make a group: press New chat, choose New group, type a name, tick the people and press Create group. Everyone in it sees who wrote each message. The admin (whoever made it) can rename it and add or remove people from Options. Anyone can leave. Groups are limited to 12 people, and there are no read ticks or typing signs inside groups.";
    if (has("invite", "coworker", "join", "second computer", "another computer", "two computers", "work pc", "home pc")) return "To bring someone in: press New chat, choose Invite someone, and press Copy invite message. Paste it to them in Teams, email or a text. They install Transmit, press New chat, choose I have an invite and paste it. You will see them at the top of your chat list with Accept. To use your own account on a second computer: install Transmit there, press Restore and choose the same backup folder.";
    if (has("add", "contact", "station", "someone", "friend", "invite", "new person")) return "To add someone: ask for their address (it starts with npub1). Press New chat, type a name, paste their address and press Start chat. They do the same with yours. If a stranger messages you first, a box appears at the top of your chat list with Accept and Block buttons.";
    if (has("backup", "back up", "restore", "lose", "lost", "new computer", "reinstall", "floppy", "lock")) return "Press the Backup button at the top. Save a backup file any time, or choose an automatic backup folder once and Transmit saves into it by itself. On a new install press Restore, click your backup folder and everything comes back. You can lock backups with a PIN. Without a backup, removing the extension erases the account for good.";
    if (has("voice", "mic", "talk", "speak", "audio")) return "Hold the mic button to talk, up to 15 seconds, and let go to send. Or click it once to start and click again to send. It travels locked like a text. The first time, the browser asks for permission to use the microphone.";
    if (has("page", "ring", "buzz", "attention")) return "The Page button at the top of a chat rings the other person's device: a bell sound, a flashing banner and a taskbar flash. You can page someone once every 8 seconds.";
    if (has("shortcut", "key", "hotkey", "fast", "find", "search")) return "Press / or Ctrl+K to search chats and messages, then Enter. Alt+N jumps to your next unread chat, and Alt+Up and Alt+Down move between chats. Esc goes back to the chat list. The Unread tab lets you answer everyone without opening each chat. Pin a chat with its pin icon to keep it on top.";
    if (has("reply", "edit", "react", "emoji", "forward", "copy", "delete a message", "unsend", "quote")) return "Point at any message to see React, Reply, Copy and More. More has Edit (your own messages), Forward, Delete for me and Delete for everyone. Replies show a small quote of the message you answered. The Emoji button sits next to the message box. Web links in messages are clickable.";
    if (has("mute", "archive", "disturb", "dnd", "quiet", "silence", "mark as unread", "mark all", "notification")) return "Open a chat and press Options: you can Pin, Mute, Archive or Mark as unread. A muted chat makes no sound and is left out of the unread number. Archived chats move to an Archived tab and return by themselves when they write to you. Mark all read is at the top of the chat list. Settings has Do not disturb (1 hour or until tomorrow); pages still ring.";
    if (has("ticks", "delivered", "seen", "receipt", "typing")) return 'Under your message: Sent means a relay took it, Delivered means it reached their device, Read means they opened the chat. You also see "typing\u2026" when they type. Both can be switched off in Settings under Privacy; if you turn them off you stop seeing theirs too.';
    if (has("my name", "profile", "display name", "who am i to them")) return "Press Settings and fill in Your name. People you chat with see it, and when a stranger first writes to you their name is already filled in on the Accept box.";
    if (has("private", "privacy", "secure", "safe", "encrypt", "server", "who can see", "read my")) return "Messages are locked on your device before they leave, pass through public relay servers that cannot read them, and unlock only on the other person's device. There is no Transmit server and no account. Relays can see which addresses talk and when, but never what is said.";
    if (has("skin", "theme", "color", "colour", "dark", "light", "font", "letter", "typewriter", "size")) return "Press Settings. Look: 13 colour looks, such as Sonar (the default), Phosphor (green screen), Ember, Helm, Mirage, Blackout, Frost, Aurora, Circuit, Cascade, Abyss, Graphite or Paper. Message lettering: Typewriter or Clean. Text size: Small, Medium or Large. Sound can be switched off there too.";
    if (has("unread", "offline", "closed", "notification", "wait", "miss", "sweep")) return "Messages wait at the relays until you open Transmit. With the window closed, Transmit can still check every 1, 10 or 30 minutes (Settings) while your browser is running, and shows a badge and a notification.";
    if (has("home", "back", "leave")) return "Press Esc, or the Chats button at the top of a chat.";
    if (has("hello", "hi ", "hey", "thanks", "thank")) return "Hello! Ask me about adding people, your address, backup, voice, paging, shortcuts or privacy.";
    return FALLBACK;
  }

  // src/wallpaper.js
  function startWallpaper(host, opts = {}) {
    const G = 44, cv = document.createElement("canvas");
    cv.className = "wall";
    cv.setAttribute("aria-hidden", "true");
    host.prepend(cv);
    const ctx2 = cv.getContext("2d");
    let W = 0, H = 0, walkers = [], sparks = [], last = 0, raf = 0, running = false, rgb2 = [79, 209, 255], fps = opts.fps || 24, colorAt = 0;
    const rnd3 = (a, b) => a + Math.random() * (b - a), pick = (a) => a[Math.floor(Math.random() * a.length)];
    const DIRS = [[1, 0], [0, 1], [-1, 0], [0, -1]];
    const glow = document.createElement("canvas");
    glow.width = glow.height = 33;
    let glowFor = "";
    const makeGlow = () => {
      const k = rgb2.join(",");
      if (k === glowFor) return;
      glowFor = k;
      const g = glow.getContext("2d");
      g.clearRect(0, 0, 33, 33);
      const gr = g.createRadialGradient(16.5, 16.5, 0, 16.5, 16.5, 16);
      gr.addColorStop(0, `rgba(${k},0.55)`);
      gr.addColorStop(1, `rgba(${k},0)`);
      g.fillStyle = gr;
      g.fillRect(0, 0, 33, 33);
    };
    const readColor = () => {
      const v = getComputedStyle(document.body).getPropertyValue("--ac").trim(), m = v.match(/^#([0-9a-f]{6})$/i);
      if (m) rgb2 = [parseInt(m[1].slice(0, 2), 16), parseInt(m[1].slice(2, 4), 16), parseInt(m[1].slice(4), 16)];
    };
    const size = () => {
      const dpr = 1;
      W = host.clientWidth;
      H = host.clientHeight;
      cv.width = Math.round(W * dpr);
      cv.height = Math.round(H * dpr);
      cv.style.width = W + "px";
      cv.style.height = H + "px";
      ctx2.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const spawn = () => {
      const cols = Math.max(2, Math.floor(W / G)), rows = Math.max(2, Math.floor(H / G));
      const d = pick(DIRS);
      return { x: Math.floor(rnd3(0, cols + 1)) * G, y: Math.floor(rnd3(0, rows + 1)) * G, d, sp: rnd3(90, 190), trail: [], run: 0, age: 0, life: rnd3(3, 7), dying: false };
    };
    const target = () => W < 600 ? 6 : 10;
    const step = (w, dt) => {
      w.age += dt;
      if (w.age > w.life) w.dying = true;
      if (!w.dying) {
        let move = w.sp * dt;
        while (move > 0) {
          const toNode = G - w.run, m = Math.min(move, toNode);
          w.x += w.d[0] * m;
          w.y += w.d[1] * m;
          w.run += m;
          move -= m;
          if (w.run >= G - 0.01) {
            w.run = 0;
            w.x = Math.round(w.x / G) * G;
            w.y = Math.round(w.y / G) * G;
            w.trail.push({ x: w.x, y: w.y });
            if (Math.random() < 0.34) {
              const i4 = DIRS.indexOf(w.d);
              w.d = DIRS[(i4 + (Math.random() < 0.5 ? 1 : 3)) % 4];
              if (Math.random() < 0.7) sparks.push({ x: w.x, y: w.y, t: 0 });
            }
            if (w.x < -G || w.y < -G || w.x > W + G || w.y > H + G) w.dying = true;
          }
        }
        if (w.trail.length > 8) w.trail.shift();
      } else {
        w.fade = (w.fade || 0) + dt * 2.2;
        if (w.trail.length && Math.random() < dt * 14) w.trail.shift();
      }
    };
    const draw = () => {
      makeGlow();
      ctx2.clearRect(0, 0, W, H);
      ctx2.globalCompositeOperation = "lighter";
      ctx2.lineCap = "round";
      ctx2.lineJoin = "round";
      const c = (a) => `rgba(${rgb2[0]},${rgb2[1]},${rgb2[2]},${a})`;
      for (const w of walkers) {
        const pts = [...w.trail];
        if (!w.dying) pts.push({ x: w.x, y: w.y });
        if (pts.length < 2) continue;
        const k = Math.max(0, 1 - (w.fade || 0));
        for (let i4 = 1; i4 < pts.length; i4++) {
          const t = i4 / (pts.length - 1), a = Math.pow(t, 2.2) * k;
          ctx2.beginPath();
          ctx2.moveTo(pts[i4 - 1].x + 0.5, pts[i4 - 1].y + 0.5);
          ctx2.lineTo(pts[i4].x + 0.5, pts[i4].y + 0.5);
          if (i4 > pts.length - 4) {
            ctx2.lineWidth = 6;
            ctx2.strokeStyle = c(a * 0.16);
            ctx2.stroke();
          }
          ctx2.lineWidth = 1.6;
          ctx2.strokeStyle = c(a * 0.85);
          ctx2.stroke();
        }
        if (!w.dying) {
          ctx2.drawImage(glow, w.x - 16, w.y - 16);
          ctx2.fillStyle = `rgba(255,255,255,0.9)`;
          ctx2.beginPath();
          ctx2.arc(w.x + 0.5, w.y + 0.5, 1.7, 0, 6.3);
          ctx2.fill();
        }
      }
      for (const s of sparks) {
        const a = 1 - s.t / 0.5, r = 3 + s.t * 30;
        ctx2.strokeStyle = c(a * 0.55);
        ctx2.lineWidth = 1;
        ctx2.beginPath();
        ctx2.arc(s.x + 0.5, s.y + 0.5, r, 0, 6.3);
        ctx2.stroke();
      }
      ctx2.globalCompositeOperation = "source-over";
    };
    const frame = (t) => {
      raf = requestAnimationFrame(frame);
      if (!running) return;
      if (t - last < 1e3 / fps - 1) return;
      const dt = Math.min(0.1, (t - last) / 1e3 || 0.033);
      last = t;
      if (t - colorAt > 2500) {
        colorAt = t;
        readColor();
      }
      for (const w of walkers) step(w, dt);
      walkers = walkers.filter((w) => !(w.dying && w.trail.length < 2));
      for (const s of sparks) s.t += dt;
      sparks = sparks.filter((s) => s.t < 0.5);
      while (walkers.length < target()) walkers.push(spawn());
      draw();
    };
    const on2 = () => {
      if (running) return;
      running = true;
      last = 0;
    };
    const vis2 = () => {
      running = !document.hidden && !stopped;
    };
    let stopped = false;
    size();
    readColor();
    window.addEventListener("resize", size);
    document.addEventListener("visibilitychange", vis2);
    if ("ResizeObserver" in window) new ResizeObserver(size).observe(host);
    running = !document.hidden;
    raf = requestAnimationFrame(frame);
    return { stop() {
      stopped = true;
      running = false;
      cancelAnimationFrame(raf);
      cv.remove();
      window.removeEventListener("resize", size);
      document.removeEventListener("visibilitychange", vis2);
    }, pause() {
      running = false;
    }, resume() {
      running = !document.hidden && !stopped;
    }, setFps(n) {
      fps = n;
    } };
  }

  // node_modules/qrcode-generator/dist/qrcode.mjs
  var qrcode = function(typeNumber, errorCorrectionLevel) {
    const PAD0 = 236;
    const PAD1 = 17;
    let _typeNumber = typeNumber;
    const _errorCorrectionLevel = QRErrorCorrectionLevel[errorCorrectionLevel];
    let _modules = null;
    let _moduleCount = 0;
    let _dataCache = null;
    const _dataList = [];
    const _this = {};
    const makeImpl = function(test, maskPattern) {
      _moduleCount = _typeNumber * 4 + 17;
      _modules = (function(moduleCount) {
        const modules = new Array(moduleCount);
        for (let row2 = 0; row2 < moduleCount; row2 += 1) {
          modules[row2] = new Array(moduleCount);
          for (let col = 0; col < moduleCount; col += 1) {
            modules[row2][col] = null;
          }
        }
        return modules;
      })(_moduleCount);
      setupPositionProbePattern(0, 0);
      setupPositionProbePattern(_moduleCount - 7, 0);
      setupPositionProbePattern(0, _moduleCount - 7);
      setupPositionAdjustPattern();
      setupTimingPattern();
      setupTypeInfo(test, maskPattern);
      if (_typeNumber >= 7) {
        setupTypeNumber(test);
      }
      if (_dataCache == null) {
        _dataCache = createData(_typeNumber, _errorCorrectionLevel, _dataList);
      }
      mapData(_dataCache, maskPattern);
    };
    const setupPositionProbePattern = function(row2, col) {
      for (let r = -1; r <= 7; r += 1) {
        if (row2 + r <= -1 || _moduleCount <= row2 + r) continue;
        for (let c = -1; c <= 7; c += 1) {
          if (col + c <= -1 || _moduleCount <= col + c) continue;
          if (0 <= r && r <= 6 && (c == 0 || c == 6) || 0 <= c && c <= 6 && (r == 0 || r == 6) || 2 <= r && r <= 4 && 2 <= c && c <= 4) {
            _modules[row2 + r][col + c] = true;
          } else {
            _modules[row2 + r][col + c] = false;
          }
        }
      }
    };
    const getBestMaskPattern = function() {
      let minLostPoint = 0;
      let pattern = 0;
      for (let i4 = 0; i4 < 8; i4 += 1) {
        makeImpl(true, i4);
        const lostPoint = QRUtil.getLostPoint(_this);
        if (i4 == 0 || minLostPoint > lostPoint) {
          minLostPoint = lostPoint;
          pattern = i4;
        }
      }
      return pattern;
    };
    const setupTimingPattern = function() {
      for (let r = 8; r < _moduleCount - 8; r += 1) {
        if (_modules[r][6] != null) {
          continue;
        }
        _modules[r][6] = r % 2 == 0;
      }
      for (let c = 8; c < _moduleCount - 8; c += 1) {
        if (_modules[6][c] != null) {
          continue;
        }
        _modules[6][c] = c % 2 == 0;
      }
    };
    const setupPositionAdjustPattern = function() {
      const pos = QRUtil.getPatternPosition(_typeNumber);
      for (let i4 = 0; i4 < pos.length; i4 += 1) {
        for (let j = 0; j < pos.length; j += 1) {
          const row2 = pos[i4];
          const col = pos[j];
          if (_modules[row2][col] != null) {
            continue;
          }
          for (let r = -2; r <= 2; r += 1) {
            for (let c = -2; c <= 2; c += 1) {
              if (r == -2 || r == 2 || c == -2 || c == 2 || r == 0 && c == 0) {
                _modules[row2 + r][col + c] = true;
              } else {
                _modules[row2 + r][col + c] = false;
              }
            }
          }
        }
      }
    };
    const setupTypeNumber = function(test) {
      const bits = QRUtil.getBCHTypeNumber(_typeNumber);
      for (let i4 = 0; i4 < 18; i4 += 1) {
        const mod2 = !test && (bits >> i4 & 1) == 1;
        _modules[Math.floor(i4 / 3)][i4 % 3 + _moduleCount - 8 - 3] = mod2;
      }
      for (let i4 = 0; i4 < 18; i4 += 1) {
        const mod2 = !test && (bits >> i4 & 1) == 1;
        _modules[i4 % 3 + _moduleCount - 8 - 3][Math.floor(i4 / 3)] = mod2;
      }
    };
    const setupTypeInfo = function(test, maskPattern) {
      const data = _errorCorrectionLevel << 3 | maskPattern;
      const bits = QRUtil.getBCHTypeInfo(data);
      for (let i4 = 0; i4 < 15; i4 += 1) {
        const mod2 = !test && (bits >> i4 & 1) == 1;
        if (i4 < 6) {
          _modules[i4][8] = mod2;
        } else if (i4 < 8) {
          _modules[i4 + 1][8] = mod2;
        } else {
          _modules[_moduleCount - 15 + i4][8] = mod2;
        }
      }
      for (let i4 = 0; i4 < 15; i4 += 1) {
        const mod2 = !test && (bits >> i4 & 1) == 1;
        if (i4 < 8) {
          _modules[8][_moduleCount - i4 - 1] = mod2;
        } else if (i4 < 9) {
          _modules[8][15 - i4 - 1 + 1] = mod2;
        } else {
          _modules[8][15 - i4 - 1] = mod2;
        }
      }
      _modules[_moduleCount - 8][8] = !test;
    };
    const mapData = function(data, maskPattern) {
      let inc = -1;
      let row2 = _moduleCount - 1;
      let bitIndex = 7;
      let byteIndex = 0;
      const maskFunc = QRUtil.getMaskFunction(maskPattern);
      for (let col = _moduleCount - 1; col > 0; col -= 2) {
        if (col == 6) col -= 1;
        while (true) {
          for (let c = 0; c < 2; c += 1) {
            if (_modules[row2][col - c] == null) {
              let dark = false;
              if (byteIndex < data.length) {
                dark = (data[byteIndex] >>> bitIndex & 1) == 1;
              }
              const mask = maskFunc(row2, col - c);
              if (mask) {
                dark = !dark;
              }
              _modules[row2][col - c] = dark;
              bitIndex -= 1;
              if (bitIndex == -1) {
                byteIndex += 1;
                bitIndex = 7;
              }
            }
          }
          row2 += inc;
          if (row2 < 0 || _moduleCount <= row2) {
            row2 -= inc;
            inc = -inc;
            break;
          }
        }
      }
    };
    const createBytes = function(buffer, rsBlocks) {
      let offset = 0;
      let maxDcCount = 0;
      let maxEcCount = 0;
      const dcdata = new Array(rsBlocks.length);
      const ecdata = new Array(rsBlocks.length);
      for (let r = 0; r < rsBlocks.length; r += 1) {
        const dcCount = rsBlocks[r].dataCount;
        const ecCount = rsBlocks[r].totalCount - dcCount;
        maxDcCount = Math.max(maxDcCount, dcCount);
        maxEcCount = Math.max(maxEcCount, ecCount);
        dcdata[r] = new Array(dcCount);
        for (let i4 = 0; i4 < dcdata[r].length; i4 += 1) {
          dcdata[r][i4] = 255 & buffer.getBuffer()[i4 + offset];
        }
        offset += dcCount;
        const rsPoly = QRUtil.getErrorCorrectPolynomial(ecCount);
        const rawPoly = qrPolynomial(dcdata[r], rsPoly.getLength() - 1);
        const modPoly = rawPoly.mod(rsPoly);
        ecdata[r] = new Array(rsPoly.getLength() - 1);
        for (let i4 = 0; i4 < ecdata[r].length; i4 += 1) {
          const modIndex = i4 + modPoly.getLength() - ecdata[r].length;
          ecdata[r][i4] = modIndex >= 0 ? modPoly.getAt(modIndex) : 0;
        }
      }
      let totalCodeCount = 0;
      for (let i4 = 0; i4 < rsBlocks.length; i4 += 1) {
        totalCodeCount += rsBlocks[i4].totalCount;
      }
      const data = new Array(totalCodeCount);
      let index = 0;
      for (let i4 = 0; i4 < maxDcCount; i4 += 1) {
        for (let r = 0; r < rsBlocks.length; r += 1) {
          if (i4 < dcdata[r].length) {
            data[index] = dcdata[r][i4];
            index += 1;
          }
        }
      }
      for (let i4 = 0; i4 < maxEcCount; i4 += 1) {
        for (let r = 0; r < rsBlocks.length; r += 1) {
          if (i4 < ecdata[r].length) {
            data[index] = ecdata[r][i4];
            index += 1;
          }
        }
      }
      return data;
    };
    const createData = function(typeNumber2, errorCorrectionLevel2, dataList) {
      const rsBlocks = QRRSBlock.getRSBlocks(typeNumber2, errorCorrectionLevel2);
      const buffer = qrBitBuffer();
      for (let i4 = 0; i4 < dataList.length; i4 += 1) {
        const data = dataList[i4];
        buffer.put(data.getMode(), 4);
        buffer.put(data.getLength(), QRUtil.getLengthInBits(data.getMode(), typeNumber2));
        data.write(buffer);
      }
      let totalDataCount = 0;
      for (let i4 = 0; i4 < rsBlocks.length; i4 += 1) {
        totalDataCount += rsBlocks[i4].dataCount;
      }
      if (buffer.getLengthInBits() > totalDataCount * 8) {
        throw "code length overflow. (" + buffer.getLengthInBits() + ">" + totalDataCount * 8 + ")";
      }
      if (buffer.getLengthInBits() + 4 <= totalDataCount * 8) {
        buffer.put(0, 4);
      }
      while (buffer.getLengthInBits() % 8 != 0) {
        buffer.putBit(false);
      }
      while (true) {
        if (buffer.getLengthInBits() >= totalDataCount * 8) {
          break;
        }
        buffer.put(PAD0, 8);
        if (buffer.getLengthInBits() >= totalDataCount * 8) {
          break;
        }
        buffer.put(PAD1, 8);
      }
      return createBytes(buffer, rsBlocks);
    };
    _this.addData = function(data, mode) {
      mode = mode || "Byte";
      let newData = null;
      switch (mode) {
        case "Numeric":
          newData = qrNumber(data);
          break;
        case "Alphanumeric":
          newData = qrAlphaNum(data);
          break;
        case "Byte":
          newData = qr8BitByte(data);
          break;
        case "Kanji":
          newData = qrKanji(data);
          break;
        default:
          throw "mode:" + mode;
      }
      _dataList.push(newData);
      _dataCache = null;
    };
    _this.isDark = function(row2, col) {
      if (row2 < 0 || _moduleCount <= row2 || col < 0 || _moduleCount <= col) {
        throw row2 + "," + col;
      }
      return _modules[row2][col];
    };
    _this.getModuleCount = function() {
      return _moduleCount;
    };
    _this.make = function() {
      if (_typeNumber < 1) {
        let typeNumber2 = 1;
        for (; typeNumber2 < 40; typeNumber2++) {
          const rsBlocks = QRRSBlock.getRSBlocks(typeNumber2, _errorCorrectionLevel);
          const buffer = qrBitBuffer();
          for (let i4 = 0; i4 < _dataList.length; i4++) {
            const data = _dataList[i4];
            buffer.put(data.getMode(), 4);
            buffer.put(data.getLength(), QRUtil.getLengthInBits(data.getMode(), typeNumber2));
            data.write(buffer);
          }
          let totalDataCount = 0;
          for (let i4 = 0; i4 < rsBlocks.length; i4++) {
            totalDataCount += rsBlocks[i4].dataCount;
          }
          if (buffer.getLengthInBits() <= totalDataCount * 8) {
            break;
          }
        }
        _typeNumber = typeNumber2;
      }
      makeImpl(false, getBestMaskPattern());
    };
    _this.createTableTag = function(cellSize, margin) {
      cellSize = cellSize || 2;
      margin = typeof margin == "undefined" ? cellSize * 4 : margin;
      let qrHtml = "";
      qrHtml += '<table style="';
      qrHtml += " border-width: 0px; border-style: none;";
      qrHtml += " border-collapse: collapse;";
      qrHtml += " padding: 0px; margin: " + margin + "px;";
      qrHtml += '">';
      qrHtml += "<tbody>";
      for (let r = 0; r < _this.getModuleCount(); r += 1) {
        qrHtml += "<tr>";
        for (let c = 0; c < _this.getModuleCount(); c += 1) {
          qrHtml += '<td style="';
          qrHtml += " border-width: 0px; border-style: none;";
          qrHtml += " border-collapse: collapse;";
          qrHtml += " padding: 0px; margin: 0px;";
          qrHtml += " width: " + cellSize + "px;";
          qrHtml += " height: " + cellSize + "px;";
          qrHtml += " background-color: ";
          qrHtml += _this.isDark(r, c) ? "#000000" : "#ffffff";
          qrHtml += ";";
          qrHtml += '"/>';
        }
        qrHtml += "</tr>";
      }
      qrHtml += "</tbody>";
      qrHtml += "</table>";
      return qrHtml;
    };
    _this.createSvgTag = function(cellSize, margin, alt, title) {
      let opts = {};
      if (typeof arguments[0] == "object") {
        opts = arguments[0];
        cellSize = opts.cellSize;
        margin = opts.margin;
        alt = opts.alt;
        title = opts.title;
      }
      cellSize = cellSize || 2;
      margin = typeof margin == "undefined" ? cellSize * 4 : margin;
      alt = typeof alt === "string" ? { text: alt } : alt || {};
      alt.text = alt.text || null;
      alt.id = alt.text ? alt.id || "qrcode-description" : null;
      title = typeof title === "string" ? { text: title } : title || {};
      title.text = title.text || null;
      title.id = title.text ? title.id || "qrcode-title" : null;
      const size = _this.getModuleCount() * cellSize + margin * 2;
      let c, mc, r, mr, qrSvg2 = "", rect;
      rect = "l" + cellSize + ",0 0," + cellSize + " -" + cellSize + ",0 0,-" + cellSize + "z ";
      qrSvg2 += '<svg version="1.1" xmlns="http://www.w3.org/2000/svg"';
      qrSvg2 += !opts.scalable ? ' width="' + size + 'px" height="' + size + 'px"' : "";
      qrSvg2 += ' viewBox="0 0 ' + size + " " + size + '" ';
      qrSvg2 += ' preserveAspectRatio="xMinYMin meet"';
      qrSvg2 += title.text || alt.text ? ' role="img" aria-labelledby="' + escapeXml([title.id, alt.id].join(" ").trim()) + '"' : "";
      qrSvg2 += ">";
      qrSvg2 += title.text ? '<title id="' + escapeXml(title.id) + '">' + escapeXml(title.text) + "</title>" : "";
      qrSvg2 += alt.text ? '<description id="' + escapeXml(alt.id) + '">' + escapeXml(alt.text) + "</description>" : "";
      qrSvg2 += '<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>';
      qrSvg2 += '<path d="';
      for (r = 0; r < _this.getModuleCount(); r += 1) {
        mr = r * cellSize + margin;
        for (c = 0; c < _this.getModuleCount(); c += 1) {
          if (_this.isDark(r, c)) {
            mc = c * cellSize + margin;
            qrSvg2 += "M" + mc + "," + mr + rect;
          }
        }
      }
      qrSvg2 += '" stroke="transparent" fill="black"/>';
      qrSvg2 += "</svg>";
      return qrSvg2;
    };
    _this.createDataURL = function(cellSize, margin) {
      cellSize = cellSize || 2;
      margin = typeof margin == "undefined" ? cellSize * 4 : margin;
      const size = _this.getModuleCount() * cellSize + margin * 2;
      const min = margin;
      const max = size - margin;
      return createDataURL(size, size, function(x, y) {
        if (min <= x && x < max && min <= y && y < max) {
          const c = Math.floor((x - min) / cellSize);
          const r = Math.floor((y - min) / cellSize);
          return _this.isDark(r, c) ? 0 : 1;
        } else {
          return 1;
        }
      });
    };
    _this.createImgTag = function(cellSize, margin, alt) {
      cellSize = cellSize || 2;
      margin = typeof margin == "undefined" ? cellSize * 4 : margin;
      const size = _this.getModuleCount() * cellSize + margin * 2;
      let img = "";
      img += "<img";
      img += ' src="';
      img += _this.createDataURL(cellSize, margin);
      img += '"';
      img += ' width="';
      img += size;
      img += '"';
      img += ' height="';
      img += size;
      img += '"';
      if (alt) {
        img += ' alt="';
        img += escapeXml(alt);
        img += '"';
      }
      img += "/>";
      return img;
    };
    const escapeXml = function(s) {
      let escaped = "";
      for (let i4 = 0; i4 < s.length; i4 += 1) {
        const c = s.charAt(i4);
        switch (c) {
          case "<":
            escaped += "&lt;";
            break;
          case ">":
            escaped += "&gt;";
            break;
          case "&":
            escaped += "&amp;";
            break;
          case '"':
            escaped += "&quot;";
            break;
          default:
            escaped += c;
            break;
        }
      }
      return escaped;
    };
    const _createHalfASCII = function(margin) {
      const cellSize = 1;
      margin = typeof margin == "undefined" ? cellSize * 2 : margin;
      const size = _this.getModuleCount() * cellSize + margin * 2;
      const min = margin;
      const max = size - margin;
      let y, x, r1, r2, p;
      const blocks = {
        "\u2588\u2588": "\u2588",
        "\u2588 ": "\u2580",
        " \u2588": "\u2584",
        "  ": " "
      };
      const blocksLastLineNoMargin = {
        "\u2588\u2588": "\u2580",
        "\u2588 ": "\u2580",
        " \u2588": " ",
        "  ": " "
      };
      let ascii = "";
      for (y = 0; y < size; y += 2) {
        r1 = Math.floor((y - min) / cellSize);
        r2 = Math.floor((y + 1 - min) / cellSize);
        for (x = 0; x < size; x += 1) {
          p = "\u2588";
          if (min <= x && x < max && min <= y && y < max && _this.isDark(r1, Math.floor((x - min) / cellSize))) {
            p = " ";
          }
          if (min <= x && x < max && min <= y + 1 && y + 1 < max && _this.isDark(r2, Math.floor((x - min) / cellSize))) {
            p += " ";
          } else {
            p += "\u2588";
          }
          ascii += margin < 1 && y + 1 >= max ? blocksLastLineNoMargin[p] : blocks[p];
        }
        ascii += "\n";
      }
      if (size % 2 && margin > 0) {
        return ascii.substring(0, ascii.length - size - 1) + Array(size + 1).join("\u2580");
      }
      return ascii.substring(0, ascii.length - 1);
    };
    _this.createASCII = function(cellSize, margin) {
      cellSize = cellSize || 1;
      if (cellSize < 2) {
        return _createHalfASCII(margin);
      }
      cellSize -= 1;
      margin = typeof margin == "undefined" ? cellSize * 2 : margin;
      const size = _this.getModuleCount() * cellSize + margin * 2;
      const min = margin;
      const max = size - margin;
      let y, x, r, p;
      const white = Array(cellSize + 1).join("\u2588\u2588");
      const black = Array(cellSize + 1).join("  ");
      let ascii = "";
      let line2 = "";
      for (y = 0; y < size; y += 1) {
        r = Math.floor((y - min) / cellSize);
        line2 = "";
        for (x = 0; x < size; x += 1) {
          p = 1;
          if (min <= x && x < max && min <= y && y < max && _this.isDark(r, Math.floor((x - min) / cellSize))) {
            p = 0;
          }
          line2 += p ? white : black;
        }
        for (r = 0; r < cellSize; r += 1) {
          ascii += line2 + "\n";
        }
      }
      return ascii.substring(0, ascii.length - 1);
    };
    _this.renderTo2dContext = function(context, cellSize) {
      cellSize = cellSize || 2;
      const length = _this.getModuleCount();
      for (let row2 = 0; row2 < length; row2++) {
        for (let col = 0; col < length; col++) {
          context.fillStyle = _this.isDark(row2, col) ? "black" : "white";
          context.fillRect(col * cellSize, row2 * cellSize, cellSize, cellSize);
        }
      }
    };
    return _this;
  };
  qrcode.stringToBytes = function(s) {
    const bytes = [];
    for (let i4 = 0; i4 < s.length; i4 += 1) {
      const c = s.charCodeAt(i4);
      bytes.push(c & 255);
    }
    return bytes;
  };
  qrcode.createStringToBytes = function(unicodeData, numChars) {
    const unicodeMap = (function() {
      const bin = base64DecodeInputStream(unicodeData);
      const read = function() {
        const b = bin.read();
        if (b == -1) throw "eof";
        return b;
      };
      let count = 0;
      const unicodeMap2 = {};
      while (true) {
        const b02 = bin.read();
        if (b02 == -1) break;
        const b1 = read();
        const b2 = read();
        const b3 = read();
        const k = String.fromCharCode(b02 << 8 | b1);
        const v = b2 << 8 | b3;
        unicodeMap2[k] = v;
        count += 1;
      }
      if (count != numChars) {
        throw count + " != " + numChars;
      }
      return unicodeMap2;
    })();
    const unknownChar = "?".charCodeAt(0);
    return function(s) {
      const bytes = [];
      for (let i4 = 0; i4 < s.length; i4 += 1) {
        const c = s.charCodeAt(i4);
        if (c < 128) {
          bytes.push(c);
        } else {
          const b = unicodeMap[s.charAt(i4)];
          if (typeof b == "number") {
            if ((b & 255) == b) {
              bytes.push(b);
            } else {
              bytes.push(b >>> 8);
              bytes.push(b & 255);
            }
          } else {
            bytes.push(unknownChar);
          }
        }
      }
      return bytes;
    };
  };
  var QRMode = {
    MODE_NUMBER: 1 << 0,
    MODE_ALPHA_NUM: 1 << 1,
    MODE_8BIT_BYTE: 1 << 2,
    MODE_KANJI: 1 << 3
  };
  var QRErrorCorrectionLevel = {
    L: 1,
    M: 0,
    Q: 3,
    H: 2
  };
  var QRMaskPattern = {
    PATTERN000: 0,
    PATTERN001: 1,
    PATTERN010: 2,
    PATTERN011: 3,
    PATTERN100: 4,
    PATTERN101: 5,
    PATTERN110: 6,
    PATTERN111: 7
  };
  var QRUtil = (function() {
    const PATTERN_POSITION_TABLE = [
      [],
      [6, 18],
      [6, 22],
      [6, 26],
      [6, 30],
      [6, 34],
      [6, 22, 38],
      [6, 24, 42],
      [6, 26, 46],
      [6, 28, 50],
      [6, 30, 54],
      [6, 32, 58],
      [6, 34, 62],
      [6, 26, 46, 66],
      [6, 26, 48, 70],
      [6, 26, 50, 74],
      [6, 30, 54, 78],
      [6, 30, 56, 82],
      [6, 30, 58, 86],
      [6, 34, 62, 90],
      [6, 28, 50, 72, 94],
      [6, 26, 50, 74, 98],
      [6, 30, 54, 78, 102],
      [6, 28, 54, 80, 106],
      [6, 32, 58, 84, 110],
      [6, 30, 58, 86, 114],
      [6, 34, 62, 90, 118],
      [6, 26, 50, 74, 98, 122],
      [6, 30, 54, 78, 102, 126],
      [6, 26, 52, 78, 104, 130],
      [6, 30, 56, 82, 108, 134],
      [6, 34, 60, 86, 112, 138],
      [6, 30, 58, 86, 114, 142],
      [6, 34, 62, 90, 118, 146],
      [6, 30, 54, 78, 102, 126, 150],
      [6, 24, 50, 76, 102, 128, 154],
      [6, 28, 54, 80, 106, 132, 158],
      [6, 32, 58, 84, 110, 136, 162],
      [6, 26, 54, 82, 110, 138, 166],
      [6, 30, 58, 86, 114, 142, 170]
    ];
    const G15 = 1 << 10 | 1 << 8 | 1 << 5 | 1 << 4 | 1 << 2 | 1 << 1 | 1 << 0;
    const G18 = 1 << 12 | 1 << 11 | 1 << 10 | 1 << 9 | 1 << 8 | 1 << 5 | 1 << 2 | 1 << 0;
    const G15_MASK = 1 << 14 | 1 << 12 | 1 << 10 | 1 << 4 | 1 << 1;
    const _this = {};
    const getBCHDigit = function(data) {
      let digit = 0;
      while (data != 0) {
        digit += 1;
        data >>>= 1;
      }
      return digit;
    };
    _this.getBCHTypeInfo = function(data) {
      let d = data << 10;
      while (getBCHDigit(d) - getBCHDigit(G15) >= 0) {
        d ^= G15 << getBCHDigit(d) - getBCHDigit(G15);
      }
      return (data << 10 | d) ^ G15_MASK;
    };
    _this.getBCHTypeNumber = function(data) {
      let d = data << 12;
      while (getBCHDigit(d) - getBCHDigit(G18) >= 0) {
        d ^= G18 << getBCHDigit(d) - getBCHDigit(G18);
      }
      return data << 12 | d;
    };
    _this.getPatternPosition = function(typeNumber) {
      return PATTERN_POSITION_TABLE[typeNumber - 1];
    };
    _this.getMaskFunction = function(maskPattern) {
      switch (maskPattern) {
        case QRMaskPattern.PATTERN000:
          return function(i4, j) {
            return (i4 + j) % 2 == 0;
          };
        case QRMaskPattern.PATTERN001:
          return function(i4, j) {
            return i4 % 2 == 0;
          };
        case QRMaskPattern.PATTERN010:
          return function(i4, j) {
            return j % 3 == 0;
          };
        case QRMaskPattern.PATTERN011:
          return function(i4, j) {
            return (i4 + j) % 3 == 0;
          };
        case QRMaskPattern.PATTERN100:
          return function(i4, j) {
            return (Math.floor(i4 / 2) + Math.floor(j / 3)) % 2 == 0;
          };
        case QRMaskPattern.PATTERN101:
          return function(i4, j) {
            return i4 * j % 2 + i4 * j % 3 == 0;
          };
        case QRMaskPattern.PATTERN110:
          return function(i4, j) {
            return (i4 * j % 2 + i4 * j % 3) % 2 == 0;
          };
        case QRMaskPattern.PATTERN111:
          return function(i4, j) {
            return (i4 * j % 3 + (i4 + j) % 2) % 2 == 0;
          };
        default:
          throw "bad maskPattern:" + maskPattern;
      }
    };
    _this.getErrorCorrectPolynomial = function(errorCorrectLength) {
      let a = qrPolynomial([1], 0);
      for (let i4 = 0; i4 < errorCorrectLength; i4 += 1) {
        a = a.multiply(qrPolynomial([1, QRMath.gexp(i4)], 0));
      }
      return a;
    };
    _this.getLengthInBits = function(mode, type) {
      if (1 <= type && type < 10) {
        switch (mode) {
          case QRMode.MODE_NUMBER:
            return 10;
          case QRMode.MODE_ALPHA_NUM:
            return 9;
          case QRMode.MODE_8BIT_BYTE:
            return 8;
          case QRMode.MODE_KANJI:
            return 8;
          default:
            throw "mode:" + mode;
        }
      } else if (type < 27) {
        switch (mode) {
          case QRMode.MODE_NUMBER:
            return 12;
          case QRMode.MODE_ALPHA_NUM:
            return 11;
          case QRMode.MODE_8BIT_BYTE:
            return 16;
          case QRMode.MODE_KANJI:
            return 10;
          default:
            throw "mode:" + mode;
        }
      } else if (type < 41) {
        switch (mode) {
          case QRMode.MODE_NUMBER:
            return 14;
          case QRMode.MODE_ALPHA_NUM:
            return 13;
          case QRMode.MODE_8BIT_BYTE:
            return 16;
          case QRMode.MODE_KANJI:
            return 12;
          default:
            throw "mode:" + mode;
        }
      } else {
        throw "type:" + type;
      }
    };
    _this.getLostPoint = function(qrcode2) {
      const moduleCount = qrcode2.getModuleCount();
      let lostPoint = 0;
      for (let row2 = 0; row2 < moduleCount; row2 += 1) {
        for (let col = 0; col < moduleCount; col += 1) {
          let sameCount = 0;
          const dark = qrcode2.isDark(row2, col);
          for (let r = -1; r <= 1; r += 1) {
            if (row2 + r < 0 || moduleCount <= row2 + r) {
              continue;
            }
            for (let c = -1; c <= 1; c += 1) {
              if (col + c < 0 || moduleCount <= col + c) {
                continue;
              }
              if (r == 0 && c == 0) {
                continue;
              }
              if (dark == qrcode2.isDark(row2 + r, col + c)) {
                sameCount += 1;
              }
            }
          }
          if (sameCount > 5) {
            lostPoint += 3 + sameCount - 5;
          }
        }
      }
      ;
      for (let row2 = 0; row2 < moduleCount - 1; row2 += 1) {
        for (let col = 0; col < moduleCount - 1; col += 1) {
          let count = 0;
          if (qrcode2.isDark(row2, col)) count += 1;
          if (qrcode2.isDark(row2 + 1, col)) count += 1;
          if (qrcode2.isDark(row2, col + 1)) count += 1;
          if (qrcode2.isDark(row2 + 1, col + 1)) count += 1;
          if (count == 0 || count == 4) {
            lostPoint += 3;
          }
        }
      }
      for (let row2 = 0; row2 < moduleCount; row2 += 1) {
        for (let col = 0; col < moduleCount - 6; col += 1) {
          if (qrcode2.isDark(row2, col) && !qrcode2.isDark(row2, col + 1) && qrcode2.isDark(row2, col + 2) && qrcode2.isDark(row2, col + 3) && qrcode2.isDark(row2, col + 4) && !qrcode2.isDark(row2, col + 5) && qrcode2.isDark(row2, col + 6)) {
            lostPoint += 40;
          }
        }
      }
      for (let col = 0; col < moduleCount; col += 1) {
        for (let row2 = 0; row2 < moduleCount - 6; row2 += 1) {
          if (qrcode2.isDark(row2, col) && !qrcode2.isDark(row2 + 1, col) && qrcode2.isDark(row2 + 2, col) && qrcode2.isDark(row2 + 3, col) && qrcode2.isDark(row2 + 4, col) && !qrcode2.isDark(row2 + 5, col) && qrcode2.isDark(row2 + 6, col)) {
            lostPoint += 40;
          }
        }
      }
      let darkCount = 0;
      for (let col = 0; col < moduleCount; col += 1) {
        for (let row2 = 0; row2 < moduleCount; row2 += 1) {
          if (qrcode2.isDark(row2, col)) {
            darkCount += 1;
          }
        }
      }
      const ratio = Math.abs(100 * darkCount / moduleCount / moduleCount - 50) / 5;
      lostPoint += ratio * 10;
      return lostPoint;
    };
    return _this;
  })();
  var QRMath = (function() {
    const EXP_TABLE = new Array(256);
    const LOG_TABLE = new Array(256);
    for (let i4 = 0; i4 < 8; i4 += 1) {
      EXP_TABLE[i4] = 1 << i4;
    }
    for (let i4 = 8; i4 < 256; i4 += 1) {
      EXP_TABLE[i4] = EXP_TABLE[i4 - 4] ^ EXP_TABLE[i4 - 5] ^ EXP_TABLE[i4 - 6] ^ EXP_TABLE[i4 - 8];
    }
    for (let i4 = 0; i4 < 255; i4 += 1) {
      LOG_TABLE[EXP_TABLE[i4]] = i4;
    }
    const _this = {};
    _this.glog = function(n) {
      if (n < 1) {
        throw "glog(" + n + ")";
      }
      return LOG_TABLE[n];
    };
    _this.gexp = function(n) {
      while (n < 0) {
        n += 255;
      }
      while (n >= 256) {
        n -= 255;
      }
      return EXP_TABLE[n];
    };
    return _this;
  })();
  var qrPolynomial = function(num2, shift) {
    if (typeof num2.length == "undefined") {
      throw num2.length + "/" + shift;
    }
    const _num = (function() {
      let offset = 0;
      while (offset < num2.length && num2[offset] == 0) {
        offset += 1;
      }
      const _num2 = new Array(num2.length - offset + shift);
      for (let i4 = 0; i4 < num2.length - offset; i4 += 1) {
        _num2[i4] = num2[i4 + offset];
      }
      return _num2;
    })();
    const _this = {};
    _this.getAt = function(index) {
      return _num[index];
    };
    _this.getLength = function() {
      return _num.length;
    };
    _this.multiply = function(e) {
      const num3 = new Array(_this.getLength() + e.getLength() - 1);
      for (let i4 = 0; i4 < _this.getLength(); i4 += 1) {
        for (let j = 0; j < e.getLength(); j += 1) {
          num3[i4 + j] ^= QRMath.gexp(QRMath.glog(_this.getAt(i4)) + QRMath.glog(e.getAt(j)));
        }
      }
      return qrPolynomial(num3, 0);
    };
    _this.mod = function(e) {
      if (_this.getLength() - e.getLength() < 0) {
        return _this;
      }
      const ratio = QRMath.glog(_this.getAt(0)) - QRMath.glog(e.getAt(0));
      const num3 = new Array(_this.getLength());
      for (let i4 = 0; i4 < _this.getLength(); i4 += 1) {
        num3[i4] = _this.getAt(i4);
      }
      for (let i4 = 0; i4 < e.getLength(); i4 += 1) {
        num3[i4] ^= QRMath.gexp(QRMath.glog(e.getAt(i4)) + ratio);
      }
      return qrPolynomial(num3, 0).mod(e);
    };
    return _this;
  };
  var QRRSBlock = (function() {
    const RS_BLOCK_TABLE = [
      // L
      // M
      // Q
      // H
      // 1
      [1, 26, 19],
      [1, 26, 16],
      [1, 26, 13],
      [1, 26, 9],
      // 2
      [1, 44, 34],
      [1, 44, 28],
      [1, 44, 22],
      [1, 44, 16],
      // 3
      [1, 70, 55],
      [1, 70, 44],
      [2, 35, 17],
      [2, 35, 13],
      // 4
      [1, 100, 80],
      [2, 50, 32],
      [2, 50, 24],
      [4, 25, 9],
      // 5
      [1, 134, 108],
      [2, 67, 43],
      [2, 33, 15, 2, 34, 16],
      [2, 33, 11, 2, 34, 12],
      // 6
      [2, 86, 68],
      [4, 43, 27],
      [4, 43, 19],
      [4, 43, 15],
      // 7
      [2, 98, 78],
      [4, 49, 31],
      [2, 32, 14, 4, 33, 15],
      [4, 39, 13, 1, 40, 14],
      // 8
      [2, 121, 97],
      [2, 60, 38, 2, 61, 39],
      [4, 40, 18, 2, 41, 19],
      [4, 40, 14, 2, 41, 15],
      // 9
      [2, 146, 116],
      [3, 58, 36, 2, 59, 37],
      [4, 36, 16, 4, 37, 17],
      [4, 36, 12, 4, 37, 13],
      // 10
      [2, 86, 68, 2, 87, 69],
      [4, 69, 43, 1, 70, 44],
      [6, 43, 19, 2, 44, 20],
      [6, 43, 15, 2, 44, 16],
      // 11
      [4, 101, 81],
      [1, 80, 50, 4, 81, 51],
      [4, 50, 22, 4, 51, 23],
      [3, 36, 12, 8, 37, 13],
      // 12
      [2, 116, 92, 2, 117, 93],
      [6, 58, 36, 2, 59, 37],
      [4, 46, 20, 6, 47, 21],
      [7, 42, 14, 4, 43, 15],
      // 13
      [4, 133, 107],
      [8, 59, 37, 1, 60, 38],
      [8, 44, 20, 4, 45, 21],
      [12, 33, 11, 4, 34, 12],
      // 14
      [3, 145, 115, 1, 146, 116],
      [4, 64, 40, 5, 65, 41],
      [11, 36, 16, 5, 37, 17],
      [11, 36, 12, 5, 37, 13],
      // 15
      [5, 109, 87, 1, 110, 88],
      [5, 65, 41, 5, 66, 42],
      [5, 54, 24, 7, 55, 25],
      [11, 36, 12, 7, 37, 13],
      // 16
      [5, 122, 98, 1, 123, 99],
      [7, 73, 45, 3, 74, 46],
      [15, 43, 19, 2, 44, 20],
      [3, 45, 15, 13, 46, 16],
      // 17
      [1, 135, 107, 5, 136, 108],
      [10, 74, 46, 1, 75, 47],
      [1, 50, 22, 15, 51, 23],
      [2, 42, 14, 17, 43, 15],
      // 18
      [5, 150, 120, 1, 151, 121],
      [9, 69, 43, 4, 70, 44],
      [17, 50, 22, 1, 51, 23],
      [2, 42, 14, 19, 43, 15],
      // 19
      [3, 141, 113, 4, 142, 114],
      [3, 70, 44, 11, 71, 45],
      [17, 47, 21, 4, 48, 22],
      [9, 39, 13, 16, 40, 14],
      // 20
      [3, 135, 107, 5, 136, 108],
      [3, 67, 41, 13, 68, 42],
      [15, 54, 24, 5, 55, 25],
      [15, 43, 15, 10, 44, 16],
      // 21
      [4, 144, 116, 4, 145, 117],
      [17, 68, 42],
      [17, 50, 22, 6, 51, 23],
      [19, 46, 16, 6, 47, 17],
      // 22
      [2, 139, 111, 7, 140, 112],
      [17, 74, 46],
      [7, 54, 24, 16, 55, 25],
      [34, 37, 13],
      // 23
      [4, 151, 121, 5, 152, 122],
      [4, 75, 47, 14, 76, 48],
      [11, 54, 24, 14, 55, 25],
      [16, 45, 15, 14, 46, 16],
      // 24
      [6, 147, 117, 4, 148, 118],
      [6, 73, 45, 14, 74, 46],
      [11, 54, 24, 16, 55, 25],
      [30, 46, 16, 2, 47, 17],
      // 25
      [8, 132, 106, 4, 133, 107],
      [8, 75, 47, 13, 76, 48],
      [7, 54, 24, 22, 55, 25],
      [22, 45, 15, 13, 46, 16],
      // 26
      [10, 142, 114, 2, 143, 115],
      [19, 74, 46, 4, 75, 47],
      [28, 50, 22, 6, 51, 23],
      [33, 46, 16, 4, 47, 17],
      // 27
      [8, 152, 122, 4, 153, 123],
      [22, 73, 45, 3, 74, 46],
      [8, 53, 23, 26, 54, 24],
      [12, 45, 15, 28, 46, 16],
      // 28
      [3, 147, 117, 10, 148, 118],
      [3, 73, 45, 23, 74, 46],
      [4, 54, 24, 31, 55, 25],
      [11, 45, 15, 31, 46, 16],
      // 29
      [7, 146, 116, 7, 147, 117],
      [21, 73, 45, 7, 74, 46],
      [1, 53, 23, 37, 54, 24],
      [19, 45, 15, 26, 46, 16],
      // 30
      [5, 145, 115, 10, 146, 116],
      [19, 75, 47, 10, 76, 48],
      [15, 54, 24, 25, 55, 25],
      [23, 45, 15, 25, 46, 16],
      // 31
      [13, 145, 115, 3, 146, 116],
      [2, 74, 46, 29, 75, 47],
      [42, 54, 24, 1, 55, 25],
      [23, 45, 15, 28, 46, 16],
      // 32
      [17, 145, 115],
      [10, 74, 46, 23, 75, 47],
      [10, 54, 24, 35, 55, 25],
      [19, 45, 15, 35, 46, 16],
      // 33
      [17, 145, 115, 1, 146, 116],
      [14, 74, 46, 21, 75, 47],
      [29, 54, 24, 19, 55, 25],
      [11, 45, 15, 46, 46, 16],
      // 34
      [13, 145, 115, 6, 146, 116],
      [14, 74, 46, 23, 75, 47],
      [44, 54, 24, 7, 55, 25],
      [59, 46, 16, 1, 47, 17],
      // 35
      [12, 151, 121, 7, 152, 122],
      [12, 75, 47, 26, 76, 48],
      [39, 54, 24, 14, 55, 25],
      [22, 45, 15, 41, 46, 16],
      // 36
      [6, 151, 121, 14, 152, 122],
      [6, 75, 47, 34, 76, 48],
      [46, 54, 24, 10, 55, 25],
      [2, 45, 15, 64, 46, 16],
      // 37
      [17, 152, 122, 4, 153, 123],
      [29, 74, 46, 14, 75, 47],
      [49, 54, 24, 10, 55, 25],
      [24, 45, 15, 46, 46, 16],
      // 38
      [4, 152, 122, 18, 153, 123],
      [13, 74, 46, 32, 75, 47],
      [48, 54, 24, 14, 55, 25],
      [42, 45, 15, 32, 46, 16],
      // 39
      [20, 147, 117, 4, 148, 118],
      [40, 75, 47, 7, 76, 48],
      [43, 54, 24, 22, 55, 25],
      [10, 45, 15, 67, 46, 16],
      // 40
      [19, 148, 118, 6, 149, 119],
      [18, 75, 47, 31, 76, 48],
      [34, 54, 24, 34, 55, 25],
      [20, 45, 15, 61, 46, 16]
    ];
    const qrRSBlock = function(totalCount, dataCount) {
      const _this2 = {};
      _this2.totalCount = totalCount;
      _this2.dataCount = dataCount;
      return _this2;
    };
    const _this = {};
    const getRsBlockTable = function(typeNumber, errorCorrectionLevel) {
      switch (errorCorrectionLevel) {
        case QRErrorCorrectionLevel.L:
          return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 0];
        case QRErrorCorrectionLevel.M:
          return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 1];
        case QRErrorCorrectionLevel.Q:
          return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 2];
        case QRErrorCorrectionLevel.H:
          return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 3];
        default:
          return void 0;
      }
    };
    _this.getRSBlocks = function(typeNumber, errorCorrectionLevel) {
      const rsBlock = getRsBlockTable(typeNumber, errorCorrectionLevel);
      if (typeof rsBlock == "undefined") {
        throw "bad rs block @ typeNumber:" + typeNumber + "/errorCorrectionLevel:" + errorCorrectionLevel;
      }
      const length = rsBlock.length / 3;
      const list = [];
      for (let i4 = 0; i4 < length; i4 += 1) {
        const count = rsBlock[i4 * 3 + 0];
        const totalCount = rsBlock[i4 * 3 + 1];
        const dataCount = rsBlock[i4 * 3 + 2];
        for (let j = 0; j < count; j += 1) {
          list.push(qrRSBlock(totalCount, dataCount));
        }
      }
      return list;
    };
    return _this;
  })();
  var qrBitBuffer = function() {
    const _buffer = [];
    let _length = 0;
    const _this = {};
    _this.getBuffer = function() {
      return _buffer;
    };
    _this.getAt = function(index) {
      const bufIndex = Math.floor(index / 8);
      return (_buffer[bufIndex] >>> 7 - index % 8 & 1) == 1;
    };
    _this.put = function(num2, length) {
      for (let i4 = 0; i4 < length; i4 += 1) {
        _this.putBit((num2 >>> length - i4 - 1 & 1) == 1);
      }
    };
    _this.getLengthInBits = function() {
      return _length;
    };
    _this.putBit = function(bit) {
      const bufIndex = Math.floor(_length / 8);
      if (_buffer.length <= bufIndex) {
        _buffer.push(0);
      }
      if (bit) {
        _buffer[bufIndex] |= 128 >>> _length % 8;
      }
      _length += 1;
    };
    return _this;
  };
  var qrNumber = function(data) {
    const _mode = QRMode.MODE_NUMBER;
    const _data = data;
    const _this = {};
    _this.getMode = function() {
      return _mode;
    };
    _this.getLength = function(buffer) {
      return _data.length;
    };
    _this.write = function(buffer) {
      const data2 = _data;
      let i4 = 0;
      while (i4 + 2 < data2.length) {
        buffer.put(strToNum(data2.substring(i4, i4 + 3)), 10);
        i4 += 3;
      }
      if (i4 < data2.length) {
        if (data2.length - i4 == 1) {
          buffer.put(strToNum(data2.substring(i4, i4 + 1)), 4);
        } else if (data2.length - i4 == 2) {
          buffer.put(strToNum(data2.substring(i4, i4 + 2)), 7);
        }
      }
    };
    const strToNum = function(s) {
      let num2 = 0;
      for (let i4 = 0; i4 < s.length; i4 += 1) {
        num2 = num2 * 10 + chatToNum(s.charAt(i4));
      }
      return num2;
    };
    const chatToNum = function(c) {
      if ("0" <= c && c <= "9") {
        return c.charCodeAt(0) - "0".charCodeAt(0);
      }
      throw "illegal char :" + c;
    };
    return _this;
  };
  var qrAlphaNum = function(data) {
    const _mode = QRMode.MODE_ALPHA_NUM;
    const _data = data;
    const _this = {};
    _this.getMode = function() {
      return _mode;
    };
    _this.getLength = function(buffer) {
      return _data.length;
    };
    _this.write = function(buffer) {
      const s = _data;
      let i4 = 0;
      while (i4 + 1 < s.length) {
        buffer.put(
          getCode(s.charAt(i4)) * 45 + getCode(s.charAt(i4 + 1)),
          11
        );
        i4 += 2;
      }
      if (i4 < s.length) {
        buffer.put(getCode(s.charAt(i4)), 6);
      }
    };
    const getCode = function(c) {
      if ("0" <= c && c <= "9") {
        return c.charCodeAt(0) - "0".charCodeAt(0);
      } else if ("A" <= c && c <= "Z") {
        return c.charCodeAt(0) - "A".charCodeAt(0) + 10;
      } else {
        switch (c) {
          case " ":
            return 36;
          case "$":
            return 37;
          case "%":
            return 38;
          case "*":
            return 39;
          case "+":
            return 40;
          case "-":
            return 41;
          case ".":
            return 42;
          case "/":
            return 43;
          case ":":
            return 44;
          default:
            throw "illegal char :" + c;
        }
      }
    };
    return _this;
  };
  var qr8BitByte = function(data) {
    const _mode = QRMode.MODE_8BIT_BYTE;
    const _data = data;
    const _bytes = qrcode.stringToBytes(data);
    const _this = {};
    _this.getMode = function() {
      return _mode;
    };
    _this.getLength = function(buffer) {
      return _bytes.length;
    };
    _this.write = function(buffer) {
      for (let i4 = 0; i4 < _bytes.length; i4 += 1) {
        buffer.put(_bytes[i4], 8);
      }
    };
    return _this;
  };
  var qrKanji = function(data) {
    const _mode = QRMode.MODE_KANJI;
    const _data = data;
    const stringToBytes2 = qrcode.stringToBytes;
    !(function(c, code) {
      const test = stringToBytes2(c);
      if (test.length != 2 || (test[0] << 8 | test[1]) != code) {
        throw "sjis not supported.";
      }
    })("\u53CB", 38726);
    const _bytes = stringToBytes2(data);
    const _this = {};
    _this.getMode = function() {
      return _mode;
    };
    _this.getLength = function(buffer) {
      return ~~(_bytes.length / 2);
    };
    _this.write = function(buffer) {
      const data2 = _bytes;
      let i4 = 0;
      while (i4 + 1 < data2.length) {
        let c = (255 & data2[i4]) << 8 | 255 & data2[i4 + 1];
        if (33088 <= c && c <= 40956) {
          c -= 33088;
        } else if (57408 <= c && c <= 60351) {
          c -= 49472;
        } else {
          throw "illegal char at " + (i4 + 1) + "/" + c;
        }
        c = (c >>> 8 & 255) * 192 + (c & 255);
        buffer.put(c, 13);
        i4 += 2;
      }
      if (i4 < data2.length) {
        throw "illegal char at " + (i4 + 1);
      }
    };
    return _this;
  };
  var byteArrayOutputStream = function() {
    const _bytes = [];
    const _this = {};
    _this.writeByte = function(b) {
      _bytes.push(b & 255);
    };
    _this.writeShort = function(i4) {
      _this.writeByte(i4);
      _this.writeByte(i4 >>> 8);
    };
    _this.writeBytes = function(b, off, len) {
      off = off || 0;
      len = len || b.length;
      for (let i4 = 0; i4 < len; i4 += 1) {
        _this.writeByte(b[i4 + off]);
      }
    };
    _this.writeString = function(s) {
      for (let i4 = 0; i4 < s.length; i4 += 1) {
        _this.writeByte(s.charCodeAt(i4));
      }
    };
    _this.toByteArray = function() {
      return _bytes;
    };
    _this.toString = function() {
      let s = "";
      s += "[";
      for (let i4 = 0; i4 < _bytes.length; i4 += 1) {
        if (i4 > 0) {
          s += ",";
        }
        s += _bytes[i4];
      }
      s += "]";
      return s;
    };
    return _this;
  };
  var base64EncodeOutputStream = function() {
    let _buffer = 0;
    let _buflen = 0;
    let _length = 0;
    let _base64 = "";
    const _this = {};
    const writeEncoded = function(b) {
      _base64 += String.fromCharCode(encode(b & 63));
    };
    const encode = function(n) {
      if (n < 0) {
        throw "n:" + n;
      } else if (n < 26) {
        return 65 + n;
      } else if (n < 52) {
        return 97 + (n - 26);
      } else if (n < 62) {
        return 48 + (n - 52);
      } else if (n == 62) {
        return 43;
      } else if (n == 63) {
        return 47;
      } else {
        throw "n:" + n;
      }
    };
    _this.writeByte = function(n) {
      _buffer = _buffer << 8 | n & 255;
      _buflen += 8;
      _length += 1;
      while (_buflen >= 6) {
        writeEncoded(_buffer >>> _buflen - 6);
        _buflen -= 6;
      }
    };
    _this.flush = function() {
      if (_buflen > 0) {
        writeEncoded(_buffer << 6 - _buflen);
        _buffer = 0;
        _buflen = 0;
      }
      if (_length % 3 != 0) {
        const padlen = 3 - _length % 3;
        for (let i4 = 0; i4 < padlen; i4 += 1) {
          _base64 += "=";
        }
      }
    };
    _this.toString = function() {
      return _base64;
    };
    return _this;
  };
  var base64DecodeInputStream = function(str) {
    const _str = str;
    let _pos = 0;
    let _buffer = 0;
    let _buflen = 0;
    const _this = {};
    _this.read = function() {
      while (_buflen < 8) {
        if (_pos >= _str.length) {
          if (_buflen == 0) {
            return -1;
          }
          throw "unexpected end of file./" + _buflen;
        }
        const c = _str.charAt(_pos);
        _pos += 1;
        if (c == "=") {
          _buflen = 0;
          return -1;
        } else if (c.match(/^\s$/)) {
          continue;
        }
        _buffer = _buffer << 6 | decode4(c.charCodeAt(0));
        _buflen += 6;
      }
      const n = _buffer >>> _buflen - 8 & 255;
      _buflen -= 8;
      return n;
    };
    const decode4 = function(c) {
      if (65 <= c && c <= 90) {
        return c - 65;
      } else if (97 <= c && c <= 122) {
        return c - 97 + 26;
      } else if (48 <= c && c <= 57) {
        return c - 48 + 52;
      } else if (c == 43) {
        return 62;
      } else if (c == 47) {
        return 63;
      } else {
        throw "c:" + c;
      }
    };
    return _this;
  };
  var gifImage = function(width, height) {
    const _width = width;
    const _height = height;
    const _data = new Array(width * height);
    const _this = {};
    _this.setPixel = function(x, y, pixel) {
      _data[y * _width + x] = pixel;
    };
    _this.write = function(out) {
      out.writeString("GIF87a");
      out.writeShort(_width);
      out.writeShort(_height);
      out.writeByte(128);
      out.writeByte(0);
      out.writeByte(0);
      out.writeByte(0);
      out.writeByte(0);
      out.writeByte(0);
      out.writeByte(255);
      out.writeByte(255);
      out.writeByte(255);
      out.writeString(",");
      out.writeShort(0);
      out.writeShort(0);
      out.writeShort(_width);
      out.writeShort(_height);
      out.writeByte(0);
      const lzwMinCodeSize = 2;
      const raster = getLZWRaster(lzwMinCodeSize);
      out.writeByte(lzwMinCodeSize);
      let offset = 0;
      while (raster.length - offset > 255) {
        out.writeByte(255);
        out.writeBytes(raster, offset, 255);
        offset += 255;
      }
      out.writeByte(raster.length - offset);
      out.writeBytes(raster, offset, raster.length - offset);
      out.writeByte(0);
      out.writeString(";");
    };
    const bitOutputStream = function(out) {
      const _out = out;
      let _bitLength = 0;
      let _bitBuffer = 0;
      const _this2 = {};
      _this2.write = function(data, length) {
        if (data >>> length != 0) {
          throw "length over";
        }
        while (_bitLength + length >= 8) {
          _out.writeByte(255 & (data << _bitLength | _bitBuffer));
          length -= 8 - _bitLength;
          data >>>= 8 - _bitLength;
          _bitBuffer = 0;
          _bitLength = 0;
        }
        _bitBuffer = data << _bitLength | _bitBuffer;
        _bitLength = _bitLength + length;
      };
      _this2.flush = function() {
        if (_bitLength > 0) {
          _out.writeByte(_bitBuffer);
        }
      };
      return _this2;
    };
    const getLZWRaster = function(lzwMinCodeSize) {
      const clearCode = 1 << lzwMinCodeSize;
      const endCode = (1 << lzwMinCodeSize) + 1;
      let bitLength = lzwMinCodeSize + 1;
      const table = lzwTable();
      for (let i4 = 0; i4 < clearCode; i4 += 1) {
        table.add(String.fromCharCode(i4));
      }
      table.add(String.fromCharCode(clearCode));
      table.add(String.fromCharCode(endCode));
      const byteOut = byteArrayOutputStream();
      const bitOut = bitOutputStream(byteOut);
      bitOut.write(clearCode, bitLength);
      let dataIndex = 0;
      let s = String.fromCharCode(_data[dataIndex]);
      dataIndex += 1;
      while (dataIndex < _data.length) {
        const c = String.fromCharCode(_data[dataIndex]);
        dataIndex += 1;
        if (table.contains(s + c)) {
          s = s + c;
        } else {
          bitOut.write(table.indexOf(s), bitLength);
          if (table.size() < 4095) {
            if (table.size() == 1 << bitLength) {
              bitLength += 1;
            }
            table.add(s + c);
          }
          s = c;
        }
      }
      bitOut.write(table.indexOf(s), bitLength);
      bitOut.write(endCode, bitLength);
      bitOut.flush();
      return byteOut.toByteArray();
    };
    const lzwTable = function() {
      const _map = {};
      let _size = 0;
      const _this2 = {};
      _this2.add = function(key) {
        if (_this2.contains(key)) {
          throw "dup key:" + key;
        }
        _map[key] = _size;
        _size += 1;
      };
      _this2.size = function() {
        return _size;
      };
      _this2.indexOf = function(key) {
        return _map[key];
      };
      _this2.contains = function(key) {
        return typeof _map[key] != "undefined";
      };
      return _this2;
    };
    return _this;
  };
  var createDataURL = function(width, height, getPixel) {
    const gif = gifImage(width, height);
    for (let y = 0; y < height; y += 1) {
      for (let x = 0; x < width; x += 1) {
        gif.setPixel(x, y, getPixel(x, y));
      }
    }
    const b = byteArrayOutputStream();
    gif.write(b);
    const base642 = base64EncodeOutputStream();
    const bytes = b.toByteArray();
    for (let i4 = 0; i4 < bytes.length; i4 += 1) {
      base642.writeByte(bytes[i4]);
    }
    base642.flush();
    return "data:image/gif;base64," + base642;
  };
  var qrcode_default = qrcode;
  var stringToBytes = qrcode.stringToBytes;

  // src/qrstyle.js
  var DOT = "#0a4f73";
  var EYE = "#0b7fb5";
  function styledQrSvg(q2) {
    const n = q2.getModuleCount(), dark = (r, c) => r >= 0 && c >= 0 && r < n && c < n && q2.isDark(r, c);
    const inEye = (r, c) => r < 7 && c < 7 || r < 7 && c >= n - 7 || r >= n - 7 && c < 7;
    let dots = "";
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (dark(r, c) && !inEye(r, c)) dots += `<rect x="${c}" y="${r}" width="1" height="1" rx=".35"/>`;
    const eye = (x, y) => `<rect x="${x + 0.5}" y="${y + 0.5}" width="6" height="6" rx="1.8" fill="none" stroke="${EYE}" stroke-width="1"/><rect x="${x + 2}" y="${y + 2}" width="3" height="3" rx="1.3" fill="${EYE}" stroke="none"/>`;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-3 -3 ${n + 6} ${n + 6}" shape-rendering="geometricPrecision"><rect x="-3" y="-3" width="${n + 6}" height="${n + 6}" fill="#fff" stroke="none"/><g fill="${DOT}" stroke="none">${dots}</g>${eye(0, 0)}${eye(n - 7, 0)}${eye(0, n - 7)}</svg>`;
  }

  // src/ui.js
  var import_jsqr = __toESM(require_jsQR());
  var $ = (s) => document.querySelector(s);
  var esc3 = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  var now3 = () => Math.floor(Date.now() / 1e3);
  var REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var eng = new Engine();
  var WEB = !(window.chrome && chrome.runtime && chrome.runtime.id);
  var BUILD = true ? "mxwml4u7" : "dev";
  var VERSION = true ? "0.18.40" : "";
  var C = /* @__PURE__ */ new Map();
  var M2 = /* @__PURE__ */ new Map();
  var S = { sweepMin: 10, sound: true, size: "m", skin: "midnight", font: "type" };
  var SKINS = [["sonar", "Sonar", "#4fd1ff", "#03060a"], ["phosphor", "Phosphor", "#5dff8f", "#010502"], ["ember", "Ember", "#ff7a2f", "#07090d"], ["helm", "Helm", "#ff9c00", "#000000"], ["mirage", "Mirage", "#e0b070", "#0c0805"], ["blackout", "Blackout", "#ff3b3b", "#050505"], ["frost", "Frost", "#dfe7ee", "#0a0d10"], ["aurora", "Aurora", "#6aa8ff", "#05070d"], ["circuit", "Circuit", "#2ee6ff", "#02060f"], ["cascade", "Cascade", "#19d36a", "#020a05"], ["abyss", "Abyss", "#1ee3cf", "#020a0e"], ["graphite", "Graphite", "#e6edf5", "#0e1013"], ["paper", "Paper", "#1f5fd1", "#eef2f7"]];
  var WEB_URL = "https://dumbdonkey.fyi/transmit/";
  var SHARE_URL = WEB_URL + "android.html";
  var drafts = {};
  var qdrafts = {};
  var myName = "";
  var typingAt = {};
  var lastTypingSent = 0;
  var isTyping = (pk) => Date.now() - (typingAt[pk] || 0) < 6e3;
  var replying = null;
  var editing = null;
  var sel = null;
  var q = "";
  var tab = "all";
  var hl = 0;
  var fresh = null;
  var dv = {};
  var lastPage = 0;
  var rec = null;
  var micHeld = false;
  var micDownAt = 0;
  var micClick = false;
  var playing = null;
  var bootAt = Date.now();
  var ICO = {
    bell: '<svg viewBox="0 0 24 24"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10 21a2 2 0 0 0 4 0"/></svg>',
    pin: '<svg viewBox="0 0 24 24"><path d="M12 17v5M9 3h6l-1 6 3 4H7l3-4z"/></svg>',
    play: '<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>',
    back: '<svg viewBox="0 0 24 24"><path d="M15 18l-6-6 6-6"/></svg>',
    file: '<svg viewBox="0 0 24 24"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5"/></svg>',
    grp: '<svg viewBox="0 0 24 24" style="width:60%;height:60%;fill:none;stroke:#0b1220;stroke-width:2"><circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.4"/><path d="M3 20c0-3.5 2.7-6 6-6s6 2.5 6 6M15 14.5c3 0 6 1.5 6 5"/></svg>',
    dots: '<svg viewBox="0 0 24 24"><circle cx="5" cy="12" r="1.4"/><circle cx="12" cy="12" r="1.4"/><circle cx="19" cy="12" r="1.4"/></svg>'
  };
  var msgsOf = (pk) => M2.get(pk) || [];
  var known = () => [...C.values()].filter((c) => c.status !== "unknown" && c.status !== "blocked");
  var unknownList = () => [...C.values()].filter((c) => c.status === "unknown");
  var isGuide = (c) => c && c.pk === GUIDE_PK;
  var isAI = (c) => c && (c.ai || isGuide(c));
  function dn(c) {
    if (c.group) return c.name || "Group";
    const n = c.name || c.theirName || npubOf(c.pk).slice(5, 11);
    if (/^[A-Z0-9 ._'-]+$/.test(n)) return n.split(" ").map((w) => w.length <= 2 ? w : w[0] + w.slice(1).toLowerCase()).join(" ");
    return n === n.toLowerCase() ? n[0].toUpperCase() + n.slice(1) : n;
  }
  var isGroup = (c) => !!(c && c.group);
  var personName = (c, pk) => pk === eng.pk ? "You" : C.get(pk) && C.get(pk).status === "known" ? dn(C.get(pk)) : c && c.names && c.names[pk] || npubOf(pk).slice(5, 11);
  var COLS = ["#6fb7ff", "#7fe3c0", "#ffb86f", "#f58fb0", "#9ad07a", "#e0a3ff", "#7ad0e8", "#f0d36a", "#ff9c8a"];
  var hash = (s) => [...s].reduce((a, ch) => a * 31 + ch.charCodeAt(0) >>> 0, 7);
  var av = (c, cls = "") => c.group ? `<div class="av ${cls}" style="background:${COLS[hash(c.pk) % COLS.length]}">${ICO.grp}</div>` : isAI(c) ? `<div class="av ${cls} ai">\u2726</div>` : `<div class="av ${cls}" style="background:${COLS[hash(c.pk) % COLS.length]}">${esc3((dn(c)[0] || "?").toUpperCase())}</div>`;
  var readMark = (c) => {
    const l = msgsOf(c.pk).slice(-1)[0];
    return l ? Math.max(l.t, c.read || 0) : now3() - 1;
  };
  var vis = (m) => !m.gone && !m.parts;
  var unreadOf = (c) => Math.max(msgsOf(c.pk).filter((m) => vis(m) && m.dir === "in" && m.t > (c.read || 0)).length, c.markedUnread ? 1 : 0);
  var totalUnread = () => known().filter((c) => !c.muted).reduce((a, c) => a + unreadOf(c), 0);
  var dndOn = () => (S.dndUntil || 0) > now3();
  var quiet = (pk) => dndOn() || !!C.get(pk)?.muted;
  var lastMsg = (c) => msgsOf(c.pk).filter(vis).slice(-1)[0];
  var prev = (m) => !m ? "No messages yet" : (m.dir === "out" ? "You: " : "") + (m.recalled ? "Message deleted" : m.kind === "voice" ? "Voice message" : m.kind === "page" ? "Page" : m.kind === "img" ? "Photo" + (m.text ? ": " + m.text : "") : m.kind === "file" ? "File: " + m.name : m.text);
  var hhmm = (t) => new Date(t * 1e3).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
  function rowTime(t) {
    const d = new Date(t * 1e3), n = /* @__PURE__ */ new Date();
    if (d.toDateString() === n.toDateString()) return hhmm(t);
    if (d.toDateString() === new Date(n - 864e5).toDateString()) return "Yesterday";
    return d.toLocaleDateString([], { weekday: "short", month: "short", day: "numeric" });
  }
  function dayLabel(t) {
    const d = new Date(t * 1e3), n = /* @__PURE__ */ new Date();
    if (d.toDateString() === n.toDateString()) return "Today";
    if (d.toDateString() === new Date(n - 864e5).toDateString()) return "Yesterday";
    return d.toLocaleDateString([], { weekday: "short", month: "short", day: "numeric" });
  }
  function results() {
    const s = q.toLowerCase();
    return known().filter((c) => (s || (tab === "arch" ? c.archived : !c.archived && (tab !== "grp" || c.group))) && (!s || dn(c).toLowerCase().includes(s) || msgsOf(c.pk).some((m) => vis(m) && m.kind === "text" && m.text.toLowerCase().includes(s)))).sort((a, b) => (b.pin ? 1 : 0) - (a.pin ? 1 : 0) || (b.ts || 0) - (a.ts || 0) || dn(a).localeCompare(dn(b)));
  }
  var QUICK2 = ["\u{1F44D}", "\u2764\uFE0F", "\u{1F602}", "\u{1F62E}", "\u{1F622}", "\u{1F64F}", "\u2705", "\u{1F440}"];
  var EMOJI = "\u{1F600} \u{1F603} \u{1F604} \u{1F601} \u{1F606} \u{1F605} \u{1F602} \u{1F923} \u{1F642} \u{1F609} \u{1F60A} \u{1F607} \u{1F970} \u{1F60D} \u{1F618} \u{1F60B} \u{1F60E} \u{1F913} \u{1F914} \u{1F610} \u{1F634} \u{1F62E} \u{1F62F} \u{1F622} \u{1F62D} \u{1F624} \u{1F621} \u{1F973} \u{1F62C} \u{1F644} \u{1F91D} \u{1F44D} \u{1F44E} \u{1F44F} \u{1F64C} \u{1F64F} \u{1F4AA} \u{1F44C} \u270C\uFE0F \u{1F91E} \u{1F440} \u2764\uFE0F \u{1F9E1} \u{1F49B} \u{1F49A} \u{1F499} \u{1F49C} \u{1F5A4} \u{1F494} \u{1F525} \u2728 \u2B50 \u{1F389} \u{1F382} \u2615 \u{1F355} \u{1F354} \u{1F37A} \u2705 \u274C \u26A0\uFE0F \u2753 \u2757 \u{1F4A1} \u{1F4CC} \u{1F4CE} \u{1F512} \u{1F511} \u{1F4BB} \u{1F5A5}\uFE0F \u{1F4F1} \u{1F5A8}\uFE0F \u{1F50C} \u{1F50B} \u{1F4F6} \u{1F310} \u{1F6E0}\uFE0F \u{1F41B} \u{1F680} \u23F0 \u{1F4C5} \u{1F4DE} \u{1F4DD}".split(" ");
  var linkify = (t) => esc3(t).replace(/(https?:\/\/[^\s<]+[^\s<.,;:!?)\]'"])/g, (u) => `<a href="${u}" target="_blank" rel="noopener noreferrer">${u}</a>`);
  function row(c, k) {
    const u = unreadOf(c), l = lastMsg(c);
    return `<div class="row ${c.pk === sel ? "sel" : ""} ${u ? "un" : ""} ${q && k === hl ? "hl" : ""}" data-pk="${c.pk}">${av(c)}<div class="nm"><b>${esc3(dn(c))}${isAI(c) ? '<span class="tag">AI</span>' : ""}${c.muted ? '<span class="mutei" title="Muted">\u{1F515}</span>' : ""}</b><span>${isTyping(c.pk) ? '<em class="typ">typing\u2026</em>' : drafts[c.pk] ? `<em class="dr">Draft:</em> ${esc3(drafts[c.pk])}` : esc3(prev(l))}</span></div><div class="meta"><span class="mt"><button type="button" class="pinb ${c.pin ? "on" : ""}" data-act="pin" data-pk="${c.pk}" title="${c.pin ? "Unpin" : "Pin to the top"}">${ICO.pin}</button>${l ? rowTime(l.t) : ""}</span>${u ? `<span class="badge">${u}</span>` : ""}</div></div>`;
  }
  function card(c) {
    const ms = msgsOf(c.pk).slice(-3);
    return `<div class="card" data-pk="${c.pk}"><div class="h" data-act="open" data-pk="${c.pk}">${av(c, "sm")}<b>${esc3(dn(c))}</b><span class="badge">${unreadOf(c)}</span></div><div class="qs">${ms.map((m) => `<div class="q ${m.dir === "out" ? "o" : ""}">${esc3(prev({ ...m, dir: "in" }))}</div>`).join("")}</div><div class="rp"><input data-reply="${c.pk}" placeholder="Reply to ${esc3(dn(c))}\u2026" autocomplete="off"><button type="button" class="btn pri sm" data-act="qreply" data-pk="${c.pk}">Send</button></div></div>`;
  }
  function requestCards() {
    return unknownList().map((c) => {
      const f = msgsOf(c.pk)[0];
      if (c.group) return `<div class="req" data-pk="${c.pk}"><div class="h">${av(c, "sm")}<b>${esc3(c.name)}</b><small>GROUP</small></div><div class="who">${esc3(personName(c, c.creator))} added you to a group with ${c.members.length - 1} other${c.members.length === 2 ? "" : "s"}.</div>${f ? `<div class="said">${esc3(prev({ ...f, dir: "in" }))}</div>` : ""}<div class="rp2"><button type="button" class="btn pri sm" data-act="gaccept" data-pk="${c.pk}">Join</button><button type="button" class="btn sm blk" data-act="block" data-pk="${c.pk}">Block</button></div></div>`;
      return `<div class="req" data-pk="${c.pk}"><div class="h">${av({ pk: c.pk, name: "?" }, "sm")}<b>${c.theirName ? esc3(c.theirName) + " wants to chat" : "New person wants to chat"}</b><small>NEW</small></div><div class="who">${esc3(npubOf(c.pk).slice(0, 22))}\u2026</div>${f ? `<div class="said">${esc3(prev({ ...f, dir: "in" }))}</div>` : ""}<div class="rp"><input type="text" maxlength="24" placeholder="Type a name to accept" value="${esc3(c.theirName || "")}" data-name="${c.pk}" autocomplete="off"></div><div class="rp2"><button type="button" class="btn pri sm" data-act="accept" data-pk="${c.pk}">Accept</button><button type="button" class="btn sm blk" data-act="block" data-pk="${c.pk}">Block</button></div></div>`;
    }).join("");
  }
  function renderList() {
    const keep = {};
    let focusPk = null, fs = 0;
    document.querySelectorAll("[data-reply]").forEach((i4) => {
      keep[i4.dataset.reply] = i4.value;
      if (document.activeElement === i4) {
        focusPk = i4.dataset.reply;
        fs = i4.selectionStart;
      }
    });
    const nameKeep = {};
    let nameFocus = null;
    document.querySelectorAll("[data-name]").forEach((i4) => {
      nameKeep[i4.dataset.name] = i4.value;
      if (document.activeElement === i4) nameFocus = i4.dataset.name;
    });
    const r = results(), unr = r.filter((c) => unreadOf(c) > 0);
    const nUn = known().filter((c) => unreadOf(c) > 0).length;
    $("#ucount").textContent = nUn;
    $("#ucount").classList.toggle("z", !nUn);
    const nArch = known().filter((c) => c.archived).length;
    $("#acount").textContent = nArch;
    $("#tabArch").hidden = !nArch && tab !== "arch";
    if (!nArch && tab === "arch") tab = "all";
    $("#markall").hidden = !known().some((c) => unreadOf(c) > 0);
    $("#bigtx").textContent = { all: "Chats", un: "Unread", grp: "Groups", arch: "Archived", talk: "Talk" }[tab] || "Chats";
    $("#markall2").hidden = $("#markall").hidden;
    $("#backall").hidden = tab !== "arch" && tab !== "un";
    $("#unchip").hidden = !(tab === "all" && nUn);
    $("#unchip").textContent = "Unread (" + nUn + ")";
    $("#instbar").hidden = !(installNeeded() && !(Date.now() - (S.instHide || 0) < 2 * 864e5));
    $("#instbtn").textContent = deferredInstall ? "Install" : "How";
    $("#altbar").hidden = !(alertsNeeded() && !(Date.now() - (S.altHide || 0) < 3 * 864e5));
    $("#appbar").hidden = !appUpd;
    $("#bkbar").hidden = !bkRemind();
    $("#tabAll").classList.toggle("on", tab === "all");
    $("#tabUn").classList.toggle("on", tab === "un");
    $("#tabArch").classList.toggle("on", tab === "arch");
    $("#tabGrp").classList.toggle("on", tab === "grp");
    for (const b of document.querySelectorAll(".tabbar [data-tb]")) b.classList.toggle("on", b.dataset.tb === "chats" && (tab === "all" || tab === "arch" || tab === "un") || b.dataset.tb === "unread" && tab === "un" || b.dataset.tb === "groups" && tab === "grp" || b.dataset.tb === "talk" && tab === "talk");
    $("#req").innerHTML = (unknownList().length ? `<div class="reqs">${requestCards()}</div>` : "") + gameCards();
    for (const [pk, v] of Object.entries(nameKeep)) {
      const i4 = document.querySelector(`[data-name="${pk}"]`);
      if (i4) i4.value = v;
    }
    if (nameFocus) document.querySelector(`[data-name="${nameFocus}"]`)?.focus();
    hl = Math.min(hl, Math.max(0, r.length - 1));
    document.body.classList.toggle("talktab", tab === "talk");
    if (tab !== "talk") talkLeave();
    if (tab === "talk") renderTalk();
    else if (tab === "un") $("#dir").innerHTML = unr.length ? unr.map(card).join("") : `<div class="empty">All caught up.<br>Nothing unread.</div>`;
    else $("#dir").innerHTML = r.map(row).join("") || `<div class="empty">${known().length ? "No chats match your search." : "No chats yet.<br>Press <b>New chat</b> to add someone."}</div>`;
    for (const [pk, v] of Object.entries(keep)) {
      const i4 = document.querySelector(`[data-reply="${pk}"]`);
      if (i4) i4.value = v;
    }
    if (focusPk) {
      const i4 = document.querySelector(`[data-reply="${focusPk}"]`);
      if (i4) {
        i4.focus();
        i4.setSelectionRange(fs, fs);
      }
    }
    if (nArch && tab === "all" && !q) $("#dir").insertAdjacentHTML("beforeend", `<div class="archrow" data-act="gotoarch">Archived chats (${nArch}) \u203A</div>`);
    $("#tbbadge").textContent = totalUnread() || "";
  }
  var GM = /* @__PURE__ */ new Map();
  var gmSave = async (r) => {
    await metaSet("gm:" + r.gid, { gid: r.gid, pk: r.pk, host: r.host, st: r.st, at: r.at, g: r.game ? r.game.toJSON() : r.g });
    await metaSet("gmidx", [...GM.keys()]);
  };
  async function gmLoad() {
    for (const g of await metaGet("gmseen") || []) seenGm.add(g);
    for (const gid of await metaGet("gmidx") || []) {
      const o = await metaGet("gm:" + gid);
      if (o && o.st !== "over") GM.set(gid, o);
    }
  }
  var gmSend = (r, msg, alert = false) => eng.control(r.pk, "game", { gid: r.gid, msg, alert }).catch(() => {
  });
  function gmCreate(r) {
    r.game = new Game({ host: r.host, send: (m) => gmSend(r, m, m.t === "shot"), onSave: () => {
      gmSave(r);
    }, onChange: () => {
    }, onEvent: (n) => gmBuzz(r, n) });
    if (r.g) r.game = Game.restore(r.g, { send: (m) => gmSend(r, m, m.t === "shot"), onSave: () => {
      gmSave(r);
    }, onChange: () => {
    }, onEvent: (n) => gmBuzz(r, n) });
    return r.game;
  }
  function gmBuzz(r, n) {
    if (r.ui) return;
    if (n === "miss-mine" || n === "hit-mine" || n === "sunk-mine") {
      try {
        navigator.vibrate && navigator.vibrate(n === "miss-mine" ? [20, 60, 20] : [60]);
      } catch (e) {
      }
      receive();
      const c = C.get(r.pk), b = $("#updone");
      if (b && c) {
        b.textContent = n === "miss-mine" ? "\u2693 Your turn in Battleship against " + dn(c) : "\u{1F4A5} " + dn(c) + " hit your ship in Battleship";
        b.hidden = false;
        setTimeout(() => {
          b.hidden = true;
        }, 4e3);
      }
    }
  }
  function gmOpen(r) {
    const c = C.get(r.pk);
    if (!c) return;
    if (!r.game) gmCreate(r);
    pan('<button type="button" class="gmback" data-act="gmhide">\u2039 Chats</button><div id="gmhost"></div>', false);
    $("#pan").classList.add("gamem");
    r.ui = mountBattleship($("#gmhost"), r.game, {
      names: { me: "YOUR", them: dn(c).toUpperCase().slice(0, 12) },
      sound: S.sound !== false,
      title: "BATTLESHIP",
      callsign: (myName || "CAPTAIN").toUpperCase().slice(0, 12),
      onClose: () => {
        r.ui && r.ui.destroy();
        r.ui = null;
        r.st = "over";
        GM.delete(r.gid);
        gmSeen(r.gid);
        metaSet("gmidx", [...GM.keys()]);
        metaSet("gm:" + r.gid, null);
        closePan();
        renderList();
      },
      onAgain: () => {
        r.ui && r.ui.destroy();
        r.ui = null;
        r.st = "over";
        GM.delete(r.gid);
        metaSet("gmidx", [...GM.keys()]);
        closePan();
        gmInvite(r.pk);
      }
    });
    r.game.nudge();
  }
  async function gmInvite(pk) {
    const gid = Math.random().toString(36).slice(2, 14), r = { gid, pk, host: true, st: "invited", at: Math.floor(Date.now() / 1e3) };
    GM.set(gid, r);
    await gmSave(r);
    await gmSend(r, { t: "inv", game: "battleship" }, true);
    closePan();
    renderList();
    const b = $("#updone");
    if (b) {
      b.textContent = "\u2693 Challenge sent. The game opens when " + dn(C.get(pk)) + " accepts.";
      b.hidden = false;
      setTimeout(() => {
        b.hidden = true;
      }, 5e3);
    }
  }
  function gmPractice() {
    const me = new Game({ host: true, send() {
    } }), bot = new Game({ host: false, send() {
    } });
    me.send = (m) => setTimeout(() => bot.receive(JSON.parse(JSON.stringify(m))), 120);
    bot.send = (m) => setTimeout(() => me.receive(JSON.parse(JSON.stringify(m))), 120);
    attachBot(bot, { delay: 700 });
    pan('<button type="button" class="gmback" data-act="gmquit">\u2039 Chats</button><div id="gmhost"></div>', false);
    $("#pan").classList.add("gamem");
    const ui = mountBattleship($("#gmhost"), me, { names: { me: "YOUR", them: "COMPUTER" }, sound: S.sound !== false, title: "PRACTICE", callsign: (myName || "CAPTAIN").toUpperCase().slice(0, 12), onClose: () => {
      ui.destroy();
      closePan();
    }, onAgain: () => {
      ui.destroy();
      gmPractice();
    } });
    gmPractice.ui = ui;
  }
  function panCartridges() {
    const c = C.get(sel);
    if (!c) return;
    const art = '<svg viewBox="0 0 200 80" preserveAspectRatio="xMidYMid slice"><defs><radialGradient id="gmg" cx="50%" cy="120%" r="90%"><stop offset="0" stop-color="var(--ac)" stop-opacity=".55"/><stop offset="1" stop-color="var(--ac)" stop-opacity="0"/></radialGradient></defs><rect width="200" height="80" fill="url(#gmg)"/><g fill="none" stroke="var(--ac)" stroke-opacity=".35"><circle cx="100" cy="86" r="30"/><circle cx="100" cy="86" r="52"/><circle cx="100" cy="86" r="74"/><path d="M0 40h200M0 62h200" stroke-opacity=".12"/></g><path d="M62 52l10-8h44l14 8-8 6H70z" fill="var(--ac)" fill-opacity=".85"/><rect x="88" y="38" width="14" height="6" rx="1" fill="var(--ac)"/><path d="M96 38V28" stroke="var(--ac)" stroke-width="2"/><circle cx="150" cy="30" r="6" fill="none" stroke="#ff6b6b" stroke-width="2"/><circle cx="150" cy="30" r="1.8" fill="#ff6b6b"/></svg>';
    pan(`${head("Games")}<div class="gtile"><div class="gart">${art}<span class="gtag">2 PLAYERS</span></div><div class="gbody"><b>Battleship</b><small>Hide your fleet. Sink theirs first.</small><span class="gbtn on" data-act="gamenew">Challenge ${esc3(dn(c))}</span><span class="gbtn" data-act="gamebot">Practice against the computer</span></div></div><p class="gsoon">More games are on the way.</p>`, true);
  }
  function gameCards() {
    return [...GM.values()].filter((r) => C.get(r.pk) && r.st !== "over").map((r) => {
      const n = esc3(dn(C.get(r.pk)));
      if (r.st === "asked") return `<div class="req"><div class="h"><b>${n} challenges you to Battleship</b><small>GAME</small></div><div class="acts"><span class="pb on" data-act="gmaccept" data-gid="${r.gid}">Play</span><span class="pb g" data-act="gmdecline" data-gid="${r.gid}">Not now</span></div></div>`;
      if (r.st === "invited") return `<div class="req"><div class="h"><b>Waiting for ${n} to accept Battleship</b><small>GAME</small></div><div class="acts"><span class="pb g" data-act="gmdecline" data-gid="${r.gid}">Cancel</span></div></div>`;
      return `<div class="req"><div class="h"><b>Battleship with ${n}</b><small>IN PLAY</small></div><div class="acts"><span class="pb on" data-act="gmopen" data-gid="${r.gid}">Back to the game</span></div></div>`;
    }).join("");
  }
  eng.addEventListener("game", (e) => {
    const { pk, gid, msg, at } = e.detail;
    if (!msg || typeof msg !== "object") return;
    let r = GM.get(gid);
    if (msg.t === "inv") {
      if (r || msg.game !== "battleship" || Date.now() / 1e3 - (at || 0) > 86400 || seenGm.has(gid)) return;
      r = { gid, pk, host: false, st: "asked", at };
      GM.set(gid, r);
      gmSave(r);
      renderList();
      receive();
      const gcn = C.get(pk);
      if (gcn && !$("#pan").classList.contains("on")) pan(`<h3>\u2693 Battleship</h3><p class="warn" style="color:var(--tx);margin-top:0">${esc3(dn(gcn))} challenges you to a game of Battleship.</p><span class="pb on" data-act="gmaccept" data-gid="${gid}">Play</span><span class="pb g" data-act="gmdecline" data-gid="${gid}">Not now</span>`, true);
      return;
    }
    if (!r || r.pk !== pk) return;
    if (msg.t === "acc" && r.st === "invited") {
      r.st = "on";
      gmCreate(r);
      gmSave(r);
      renderList();
      return gmOpen(r);
    }
    if (msg.t === "dec") {
      GM.delete(gid);
      metaSet("gmidx", [...GM.keys()]);
      renderList();
      const b = $("#updone");
      if (b) {
        b.textContent = dn(C.get(pk)) + " is not up for Battleship right now.";
        b.hidden = false;
        setTimeout(() => {
          b.hidden = true;
        }, 4e3);
      }
      return;
    }
    if (r.st !== "on") {
      (r.q = r.q || []).push(msg);
      return;
    }
    if (!r.game) gmCreate(r);
    r.game.receive(msg);
  });
  var seenGm = /* @__PURE__ */ new Set();
  var gmSeen = (gid) => {
    seenGm.add(gid);
    metaSet("gmseen", [...seenGm].slice(-60));
  };
  var TK = { pk: null, tx: null, rx: null, rxPk: null, rxId: null, sig: "", lvl: 0, busy: false };
  var talkPeers = () => known().filter((c) => !c.group && c.pk !== eng.pk).sort((a, b) => (b.ts || 0) - (a.ts || 0));
  var talkCur = () => {
    const l = talkPeers();
    return l.find((c) => c.pk === TK.pk) || l[0] || null;
  };
  function talkStatus() {
    return TK.tx ? "TRANSMITTING" : TK.rx ? "RECEIVING" : TK.err ? TK.err : "READY";
  }
  function renderTalk() {
    const l = talkPeers(), c = talkCur();
    if (c) TK.pk = c.pk;
    const idx3 = c ? l.indexOf(c) : 0, sig = [l.map((x) => x.pk).join(), c && c.pk, c && dn(c)].join("|");
    if ($("#dir .radio") && TK.sig === sig) return;
    TK.sig = sig;
    if ($("#req")) $("#req").innerHTML = "";
    if (!c) {
      $("#dir").innerHTML = '<div class="empty">Nobody to talk to yet.<br>Add someone with the + button first.</div>';
      return;
    }
    const holes = Array.from({ length: 56 }, () => "<i></i>").join(""), bars = Array.from({ length: 12 }, () => '<i class="o"></i>').join("");
    $("#dir").innerHTML = `<div class="radio"><div class="rant"></div><div class="rknob"></div><div class="rled"></div>
   <div class="rscr"><div class="r1"><span>CH ${String(idx3 + 1).padStart(2, "0")} / ${String(l.length).padStart(2, "0")}</span><span id="rsig">READY</span></div><div class="rch">${esc3(dn(c).toUpperCase().slice(0, 12))}</div><div class="rsub" id="rsub"></div><div class="rml" id="rml">${bars}</div></div>
   <div class="rgrille">${holes}</div>
   <div class="rctl"><div class="rdw"><div class="rdial" data-act="talknext" style="--rot:${idx3 * 40 % 360}deg"><b></b></div><span class="rlab">CHANNEL</span></div>
   <div class="rbtns"><div class="rk" data-act="talkprev">\u25C2 PREV</div><div class="rk" data-act="talknext">NEXT \u25B8</div><div class="rk" data-act="talkchat">OPEN CHAT</div></div></div>
   <div class="rptt" id="rptt">PUSH TO TALK<small>HOLD</small></div></div>`;
    talkPaint();
  }
  function talkPaint() {
    const sub = $("#rsub");
    if (sub) sub.textContent = TK.tx ? "TX " + String(Math.floor((Date.now() - (TK.txAt || Date.now())) / 1e3)).padStart(2, "0") + "s  \u25CF ON AIR" : TK.rx ? "INCOMING VOICE" : TK.heard ? "LAST HEARD " + TK.heard : "STANDBY  \xB7  HOLD TO TALK";
    const sg = $("#rsig");
    if (sg) {
      sg.textContent = talkStatus();
      document.querySelector(".radio")?.classList.toggle("tx", !!TK.tx);
      document.querySelector(".radio")?.classList.toggle("rxm", !!TK.rx);
    }
    const bs = document.querySelectorAll("#rml i");
    const on2 = Math.round(TK.lvl * bs.length);
    bs.forEach((b, i4) => b.classList.toggle("o", i4 >= on2));
  }
  function talkStep(d) {
    const l = talkPeers();
    if (!l.length || TK.tx) return;
    try {
      navigator.vibrate && navigator.vibrate(8);
    } catch (e) {
    }
    const i4 = Math.max(0, l.findIndex((c) => c.pk === TK.pk));
    TK.pk = l[(i4 + d + l.length) % l.length].pk;
    click();
    renderTalk();
  }
  async function talkDown() {
    const c = talkCur();
    if (!c || TK.tx || TK.busy) return;
    if (!talkSupported()) {
      TK.err = "NO MIC HERE";
      return talkPaint();
    }
    if (TK.rx) {
      TK.rx.stop();
      TK.rx = null;
    }
    TK.busy = true;
    TK.err = "";
    try {
      talkOn();
      try {
        navigator.vibrate && navigator.vibrate(18);
      } catch (e) {
      }
      TK.tx = { pk: c.pk };
      TK.txAt = Date.now();
      talkPaint();
      const t = await startTalk((piece) => eng.control(c.pk, "talk", piece), (v) => {
        TK.lvl = v;
        talkPaint();
      });
      if (TK.tx) TK.tx.h = t;
      else t.stop();
      if (TK.upEarly) {
        TK.upEarly = false;
        talkUp();
      }
    } catch (e) {
      TK.tx = null;
      TK.err = "MIC BLOCKED";
      error();
    }
    TK.busy = false;
    talkPaint();
  }
  async function talkUp() {
    if (!TK.tx) return;
    if (!TK.tx.h) {
      TK.upEarly = true;
      return;
    }
    const h = TK.tx.h;
    TK.tx = null;
    TK.lvl = 0;
    talkPaint();
    talkOff();
    try {
      navigator.vibrate && navigator.vibrate([10, 40, 10]);
    } catch (e) {
    }
    await h.stop();
    talkPaint();
  }
  function talkLeave() {
    if (TK.tx) talkUp();
    if (TK.rx) {
      TK.rx.stop();
      TK.rx = null;
    }
    micClose();
    TK.sig = "";
  }
  eng.addEventListener("talk", (e) => {
    const d = e.detail, c = C.get(d.pk);
    if (!c || c.status !== "known" || TK.tx) return;
    if (!TK.rx || TK.rxId !== d.id) {
      if (d.seq !== 0 && !TK.rx) {
        if (!TK.late) TK.late = {};
        return;
      }
      if (TK.rx) TK.rx.stop();
      TK.rxId = d.id;
      TK.rxPk = d.pk;
      TK.rx = new Rx(d.mime, () => {
        if (TK.rxId === d.id) {
          TK.rx = null;
          TK.lvl = 0;
          rxOff();
          TK.heard = (/* @__PURE__ */ new Date()).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
          talkPaint();
        }
      });
      rxOn();
      try {
        navigator.vibrate && navigator.vibrate([25, 50, 25]);
      } catch (e2) {
      }
      if (tab === "talk") {
        TK.pk = d.pk;
        TK.sig = "";
        renderTalk();
      } else {
        const b = $("#updone");
        if (b) {
          b.textContent = "\u{1F4FB} " + dn(c) + " is talking. Open Talk to answer.";
          b.hidden = false;
          setTimeout(() => {
            b.hidden = true;
          }, 4e3);
        }
      }
    }
    TK.lvl = 0.3 + Math.random() * 0.6;
    talkPaint();
    TK.rx.feed(d.seq, d.data, d.end);
  });
  setInterval(() => {
    if (tab !== "talk") return;
    if (TK.rx && !TK.tx) TK.lvl = TK.rx.audio.paused ? 0 : 0.2 + Math.random() * 0.7;
    else if (!TK.tx) TK.lvl = Math.random() < 0.35 ? Math.random() * 0.14 : 0;
    talkPaint();
  }, 150);
  document.addEventListener("pointerdown", (e) => {
    if (e.target.closest("#rptt")) {
      e.preventDefault();
      e.target.closest("#rptt").setPointerCapture?.(e.pointerId);
      talkDown();
    }
  });
  document.addEventListener("pointerup", () => talkUp());
  document.addEventListener("pointercancel", () => talkUp());
  document.addEventListener("keydown", (e) => {
    if (tab === "talk" && e.code === "Space" && !e.repeat && !/INPUT|TEXTAREA/.test(document.activeElement?.tagName || "")) {
      e.preventDefault();
      talkDown();
    }
  });
  document.addEventListener("keyup", (e) => {
    if (tab === "talk" && e.code === "Space") talkUp();
  });
  function tick(m, c) {
    if (m.dir !== "out" || m.local) return "";
    if (c && c.group) return m.sent === null || m.sent === void 0 ? ` \xB7 <span class="wait">Sending${m.n ? " " + (m.prog || 0) + "/" + m.n : ""}\u2026</span>` : m.sent === 0 ? ' \xB7 <span class="bad">\u2717 Not sent</span>' : ` \xB7 <span title="${m.sent} of ${m.total} members' relays took it">\u2713 Sent</span>`;
    if (m.sent === null || m.sent === void 0) return ` \xB7 <span class="wait">Sending${m.n ? " " + (m.prog || 0) + "/" + m.n : ""}\u2026</span>`;
    if (m.sent === 0) return ' \xB7 <span class="bad">\u2717 Not sent</span>';
    if (m.state === "read") return ' \xB7 <span class="rd" title="They have read it">\u2713\u2713 Read</span>';
    if (m.state === "delivered") return ' \xB7 <span title="It reached their device">\u2713\u2713 Delivered</span>';
    return ` \xB7 <span title="${m.sent} of ${m.total || 3} relay servers took it">\u2713 Sent</span>`;
  }
  function quoteOf(m, c) {
    if (!m.replyTo) return "";
    const t = msgsOf(c.pk).find((x) => x.id === m.replyTo);
    if (!t || t.gone) return `<div class="quote"><span>Original message not available</span></div>`;
    return `<div class="quote" data-act="jump" data-id="${esc3(t.id)}"><b>${t.dir === "out" ? "You" : esc3(isGroup(c) ? personName(c, t.from) : dn(c))}</b><span>${esc3(prev({ ...t, dir: "in" }).slice(0, 90))}</span></div>`;
  }
  function rxRow(m) {
    const rx = m.rx || {}, groups = {};
    for (const [who, e] of Object.entries(rx)) (groups[e] = groups[e] || []).push(who);
    const chips = Object.entries(groups).map(([e, who]) => `<button type="button" class="rxc ${who.includes(eng.pk) ? "me" : ""}" data-act="react" data-id="${esc3(m.id)}" data-e="${esc3(e)}">${esc3(e)} ${who.length > 1 ? who.length : ""}</button>`).join("");
    return chips ? `<div class="rx">${chips}</div>` : "";
  }
  function toolbar(m) {
    return `<div class="tb2"><button type="button" data-act="mreact" data-id="${esc3(m.id)}">React</button><button type="button" data-act="mreply" data-id="${esc3(m.id)}">Reply</button>${m.kind === "text" ? `<button type="button" data-act="mcopy" data-id="${esc3(m.id)}">Copy</button>` : ""}<button type="button" data-act="mmore" data-id="${esc3(m.id)}">More</button></div>`;
  }
  function line(m, c) {
    const out = m.dir === "out";
    if (m.kind === "sys") return `<div class="sysline">${esc3(m.text)} \xB7 ${hhmm(m.t)}</div>`;
    const who = isGroup(c) && !out ? `<b class="who2" style="color:${COLS[hash(m.from || "") % COLS.length]}">${esc3(personName(c, m.from))}</b>` : "";
    if (m.kind === "page") return `<div class="sysline pg">${ICO.bell}${out ? "You paged " + esc3(dn(c)) : esc3(dn(c)) + " paged you"} \xB7 ${hhmm(m.t)}</div>`;
    if (m.recalled) return `<div class="m ${out ? "out" : "in"} recalled" data-mid="${esc3(m.id)}"><i>This message was deleted</i><small>${hhmm(m.t)}</small></div>`;
    if (m.kind === "img" || m.kind === "file") {
      const body = !m.data ? "<i>Not available</i>" : m.kind === "img" ? `<img class="aimg" data-act="viewimg" data-id="${esc3(m.id)}" src="${blobUrl(m)}" alt="${esc3(m.name)}">` : `<div class="afile"><span class="afi">${ICO.file}</span><span class="afn"><b>${esc3(m.name)}</b><small>${kb(m.size)}</small></span><button type="button" class="btn sm" data-act="savefile" data-id="${esc3(m.id)}">Save</button></div>`;
      return `<div class="m ${out ? "out" : "in"} att" data-mid="${esc3(m.id)}">${who}${quoteOf(m, c)}${body}${m.text ? `<span class="bt">${linkify(m.text)}</span>` : ""}<small>${hhmm(m.t)}${tick(m, c)}</small>${rxRow(m)}${toolbar(m)}</div>`;
    }
    if (m.kind === "voice") return `<div class="m ${out ? "out" : "in"} voice" data-mid="${esc3(m.id)}">${who}${quoteOf(m, c)}<button type="button" class="vp ${playing === m.id ? "playing" : ""}" data-act="play" data-id="${esc3(m.id)}"><span class="pl">${ICO.play}</span><span class="wave">${[6, 12, 8, 16, 10, 6, 14, 9, 5, 11].map((x) => `<i style="height:${x}px"></i>`).join("")}</span><span>${Math.round((m.ms || 0) / 1e3)}s</span></button><small style="margin:0">${hhmm(m.t)}${tick(m, c)}</small>${rxRow(m)}${toolbar(m)}</div>`;
    const dec2 = m.id === fresh && !REDUCED;
    return `<div class="m ${out ? "out" : "in"}" data-mid="${esc3(m.id)}">${who}${quoteOf(m, c)}<span class="bt" ${dec2 ? `data-dec="${esc3(m.text)}"` : ""}>${dec2 ? "" : linkify(m.text)}</span><small>${hhmm(m.t)}${m.editedAt ? " \xB7 edited" : ""}${tick(m, c)}</small>${rxRow(m)}${toolbar(m)}</div>`;
  }
  var shownPk = null;
  var stickBottom = true;
  var logAtBottom = true;
  var logMoved = 0;
  var toBottom = () => {
    const lg = $("#log");
    if (lg && sel) lg.scrollTop = lg.scrollHeight;
  };
  var stickBurst = () => {
    const t0 = Date.now();
    [0, 120, 400, 1e3, 2e3].forEach((d) => setTimeout(() => {
      if (logMoved > t0 || !logAtBottom) return;
      toBottom();
    }, d));
  };
  {
    const lg = $("#log");
    lg.addEventListener("scroll", () => {
      if (lg.clientHeight > 0) logAtBottom = lg.scrollHeight - lg.scrollTop - lg.clientHeight < 140;
    }, { passive: true });
    for (const ev of ["touchstart", "wheel", "keydown", "mousedown"]) lg.addEventListener(ev, () => {
      logMoved = Date.now();
    }, { passive: true });
    lg.addEventListener("load", () => {
      if (logAtBottom && Date.now() - logMoved > 600) toBottom();
    }, true);
    try {
      new ResizeObserver(() => {
        if (logAtBottom && lg.clientHeight > 0) toBottom();
      }).observe(lg);
    } catch (e) {
    }
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden && logAtBottom) stickBurst();
    });
    window.addEventListener("pageshow", () => {
      if (logAtBottom) stickBurst();
    });
  }
  function renderChat() {
    const c = C.get(sel), log = $("#log"), head2 = $("#chhead");
    stickBottom = shownPk !== sel || (log.clientHeight > 0 ? log.scrollHeight - log.scrollTop - log.clientHeight < 140 : logAtBottom);
    shownPk = sel;
    if (shownPk && stickBottom) logAtBottom = true;
    $("#app").classList.toggle("open", !!c);
    if (!c) {
      head2.innerHTML = `<h2 id="who">Home</h2>`;
      log.innerHTML = `<div class="home"><h2>${known().length ? "Pick a chat" : "Welcome"}</h2><p>${known().length ? "Choose someone from the list, or start a new chat." : "Share your address with someone, then press New chat to add theirs."}</p><div class="addr">${esc3(eng.npub || "")}</div><button type="button" class="btn pri" data-act="invite" style="margin:6px auto 8px;height:44px"><span>Invite a coworker</span></button><br><button type="button" class="pb" data-act="newjoin">I have an invite</button><button type="button" class="pb g" data-act="copy2">Copy my address</button><div class="msgline" id="cpmsg"></div></div>`;
      log.scrollTop = 0;
      return;
    }
    head2.innerHTML = `<button type="button" class="back" data-act="home">${ICO.back}Chats</button>${av(c)}<div><h2 id="who">${esc3(dn(c))}${isAI(c) ? '<span class="tag">AI</span>' : ""}</h2><small>${isGroup(c) ? esc3(c.removed ? "You were removed from this group" : c.members.map((x) => personName(c, x)).join(", ")) : isGuide(c) ? "Built-in help. Ask me anything." : isTyping(c.pk) ? '<span class="typ">typing\u2026</span>' : isAI(c) ? "Answers instantly" : c.theirName && c.theirName.toLowerCase() !== (c.name || "").toLowerCase() ? "Goes by " + esc3(c.theirName) : lastMsg(c) ? "Last message " + rowTime(lastMsg(c).t) : "No messages yet"}</small></div><span class="sp"></span>${isGroup(c) ? "" : `<button type="button" class="btn" id="pg" data-act="page">${ICO.bell}<span>Page<span class="nm2"> ${esc3(dn(c))}</span></span></button>`}<button type="button" class="btn" id="opts" data-act="chatopts" data-pk="${c.pk}">${ICO.dots}<span>Options</span></button>`;
    renderInfo(c);
    const ms = msgsOf(c.pk).filter(vis), n = ms.length, d = dv[c.pk] || 0;
    let h = "", day = "";
    ms.forEach((m, i4) => {
      const dl = dayLabel(m.t);
      if (dl !== day) {
        day = dl;
        h += `<div class="day">${dl}</div>`;
      }
      if (d && i4 === n - d) h += `<div class="newdiv">${d} new</div>`;
      h += line(m, c);
    });
    if (isGuide(c)) h += `<div class="chips">${QUICK.map((x) => `<button type="button" class="chip" data-act="gq" data-q="${esc3(x)}">${esc3(x)}</button>`).join("")}</div>`;
    log.innerHTML = h || '<div class="empty">No messages yet.<br>Type below and press <b>Send</b>.</div>';
    if (stickBottom) {
      log.scrollTop = log.scrollHeight;
      stickBurst();
    }
    const el = log.querySelector("[data-dec]");
    if (el) decode3(el, el.dataset.dec);
    fresh = null;
  }
  function renderInfo(c) {
    const el = $("#info");
    if (!el) return;
    if (!c) {
      el.innerHTML = "";
      return;
    }
    const ms = msgsOf(c.pk).filter(vis), files = ms.filter((m) => m.kind === "file" && m.data).slice(-6).reverse(), imgs = ms.filter((m) => m.kind === "img" && m.data).slice(-9).reverse();
    const who = c.group ? `${c.members.length} people` : isAI(c) ? "Built-in helper" : npubOf(c.pk).slice(0, 12) + "\u2026" + npubOf(c.pk).slice(-6);
    el.innerHTML = `<div class="ihead">${av(c, "xl")}<b>${esc3(dn(c))}</b><small>${esc3(who)}</small><div class="iact">${c.group || isGuide(c) ? "" : `<button type="button" class="rb" data-act="page" title="Page ${esc3(dn(c))}">${ICO.bell}</button>`}<button type="button" class="rb" data-act="chatopts" data-pk="${c.pk}" title="Options">${ICO.dots}</button></div></div>` + (c.group ? `<h4>People</h4>${c.members.map((x) => `<div class="imem">${av({ pk: x, name: personName(c, x) }, "sm")}<span>${esc3(personName(c, x))}${(c.admins || []).includes(x) ? " \xB7 admin" : ""}</span></div>`).join("")}` : "") + `<h4>Files</h4>${files.map((m) => `<div class="ifile"><span>${ICO.file}</span><b>${esc3(m.name)}<small>${kb(m.size)}</small></b><button type="button" data-act="savefile" data-id="${esc3(m.id)}">Save</button></div>`).join("") || '<small style="color:var(--mu)">None yet</small>'}<h4>Images</h4>${imgs.length ? `<div class="igrid">${imgs.map((m) => `<img src="${blobUrl(m)}" alt="" data-act="viewimg" data-id="${esc3(m.id)}">`).join("")}</div>` : '<small style="color:var(--mu)">None yet</small>'}`;
  }
  function decode3(el, full) {
    let i4 = 0, tk = 0;
    el.classList.add("typing");
    const ticks = Math.max(10, Math.min(120, Math.round(Math.min(2400, Math.max(300, full.length * 28)) / 20))), step = Math.max(1, Math.ceil(full.length / ticks));
    const t = setInterval(() => {
      i4 = Math.min(full.length, i4 + step);
      tk++;
      el.textContent = full.slice(0, i4);
      if (stickBottom) {
        const lg = $("#log");
        lg.scrollTop = lg.scrollHeight;
      }
      if (tk % 3 === 1 && !quiet(sel)) (full[i4 - 1] === " " ? typeSpace : typeKey)();
      if (i4 >= full.length) {
        clearInterval(t);
        el.classList.remove("typing");
        el.innerHTML = linkify(full);
        if (!quiet(sel)) bell();
      }
    }, 20);
  }
  var syncSend = () => {
    const i4 = $("#inp");
    if (i4) $("#comp").classList.toggle("has-text", !!i4.value.trim());
  };
  function panPlus() {
    const gc = C.get(sel), canGame = gc && !gc.group && !isAI(gc);
    pan(`${head("Add to this chat")}${bigopt("plusfile", "Picture or file", "Photos, videos and documents")}${bigopt("plusemo", "Emoji", "Say it with a face")}${canGame ? bigopt("cartopen", "Games", "Battleship and more") : ""}<p class="warn" style="font-size:12px">You can also paste a screenshot (Ctrl+V) or drag a file onto the chat.</p>`, true);
  }
  function syncComposer() {
    const i4 = $("#inp"), c = C.get(sel);
    if (i4.disabled === !!c) {
      i4.value = sel && drafts[sel] || "";
    }
    const rm = !!(c && c.removed);
    i4.disabled = !c || rm;
    i4.placeholder = rm ? "You are no longer in this group" : c ? `Message ${dn(c)}\u2026` : "Pick a chat to write";
    $("#mic").disabled = !c || rm;
    $("#att").disabled = !c || rm;
    syncSend();
    $("#go").disabled = !c || rm;
    $("#emo").disabled = !c || rm;
  }
  function meChip() {
    const a = $("#seav"), n = $("#senm");
    if (a) a.textContent = (myName || "?").trim().charAt(0).toUpperCase() || "?";
    if (n) n.textContent = myName || "Settings";
  }
  function all() {
    renderList();
    renderChat();
    syncComposer();
    badge();
    bkLed();
    meChip();
  }
  function badge() {
    const n = totalUnread() + unknownList().length;
    document.title = (n ? `(${n}) ` : "") + "Transmit";
    try {
      chrome.action.setBadgeText({ text: n ? String(n) : "" });
      chrome.action.setBadgeBackgroundColor({ color: "#ff6b9a" });
    } catch (e) {
    }
  }
  function stashDraft() {
    if (sel) drafts[sel] = $("#inp").value;
  }
  async function open(pk) {
    const c = C.get(pk);
    if (!c) return;
    stashDraft();
    clearCtx();
    sel = pk;
    dv[pk] = unreadOf(c);
    c.read = readMark(c);
    await contactPut(c);
    if (c.markedUnread) {
      c.markedUnread = false;
      await contactPut(c);
    }
    q = "";
    hl = 0;
    $("#fq").value = "";
    closePan();
    $("#pgbn").classList.remove("on");
    all();
    $("#inp").value = drafts[pk] || "";
    $("#inp").focus();
    ackRead(pk);
  }
  function goHome() {
    stashDraft();
    clearCtx();
    sel = null;
    closePan();
    $("#pgbn").classList.remove("on");
    all();
  }
  function nextUnread() {
    const c = results().find((c2) => unreadOf(c2) && c2.pk !== sel) || results().find((c2) => unreadOf(c2));
    if (c) open(c.pk);
    else error();
  }
  function cycleChat(dir) {
    const r = results();
    if (!r.length) return;
    const i4 = r.findIndex((c) => c.pk === sel);
    open(r[(i4 + dir + r.length) % r.length].pk);
  }
  async function guideSay(text, silent) {
    const c = C.get(GUIDE_PK);
    if (!c) return;
    const m = { id: "g" + Date.now() + Math.random().toString(36).slice(2, 6), pk: GUIDE_PK, dir: "in", t: now3(), kind: "text", text, local: true };
    await msgAdd(m);
    (M2.get(c.pk) || M2.set(c.pk, []).get(c.pk)).push(m);
    c.ts = m.t;
    const viewing = sel === c.pk && !$("#pan").classList.contains("on");
    if (viewing) {
      c.read = m.t;
      fresh = m.id;
    }
    await contactPut(c);
    if (!silent) receive();
    all();
  }
  async function ensureGuide() {
    if (C.has(GUIDE_PK) || await metaGet("guideMade")) return;
    const t = now3() - 3, c = { pk: GUIDE_PK, name: "Guide", status: "known", pin: true, ts: t, read: 0, ai: true, guide: true };
    C.set(c.pk, c);
    await contactPut(c);
    await metaSet("guideMade", true);
    for (let i4 = 0; i4 < WELCOME.length; i4++) {
      const m = { id: "gw" + i4 + Date.now(), pk: c.pk, dir: "in", t: t + i4, kind: "text", text: WELCOME[i4], local: true };
      await msgAdd(m);
      (M2.get(c.pk) || M2.set(c.pk, []).get(c.pk)).push(m);
    }
    all();
  }
  async function guideAsk(text) {
    const c = C.get(GUIDE_PK);
    if (!c || !text.trim()) return;
    const m = { id: "gq" + Date.now(), pk: c.pk, dir: "out", t: now3(), kind: "text", text: text.trim(), local: true };
    await msgAdd(m);
    (M2.get(c.pk) || M2.set(c.pk, []).get(c.pk)).push(m);
    c.ts = m.t;
    c.read = m.t;
    dv[c.pk] = 0;
    await contactPut(c);
    carriage();
    all();
    setTimeout(() => guideSay(answer(text, { npub: eng.npub })), 650);
  }
  var rq = {};
  var rqTimer = null;
  function queueReceipt(pk, state, id) {
    const c = C.get(pk);
    if (!c || c.status !== "known" || isGuide(c)) return;
    if (state === "read" && S.receipts === false) return;
    (rq[pk + "|" + state] = rq[pk + "|" + state] || /* @__PURE__ */ new Set()).add(id);
    clearTimeout(rqTimer);
    rqTimer = setTimeout(flushReceipts, 1200);
  }
  async function flushReceipts() {
    for (const [key, set] of Object.entries(rq)) {
      delete rq[key];
      const [pk, state] = key.split("|"), ids = [...set];
      for (let i4 = 0; i4 < ids.length; i4 += 40) eng.control(pk, "receipt", { state, ids: ids.slice(i4, i4 + 40) });
      for (const id of ids) {
        const m = findMsg(id);
        if (m) {
          m[state === "read" ? "rd" : "dlv"] = true;
          msgPut(m);
        }
      }
    }
  }
  function ackRead(pk) {
    for (const m of msgsOf(pk)) if (m.dir === "in" && vis(m) && !m.rd && !m.recalled && m.kind !== "page") queueReceipt(pk, "read", m.id);
  }
  function onTypingKey() {
    const c = C.get(sel);
    if (!c || isGuide(c) || S.typing === false || !$("#inp").value.trim()) return;
    if (Date.now() - lastTypingSent < 3500) return;
    lastTypingSent = Date.now();
    eng.control(c.pk, "typing");
  }
  var findMsg = (id) => msgsOf(sel).find((m) => m.id === id) || [...M2.values()].flat().find((m) => m.id === id);
  function renderCtx() {
    const b = $("#ctxbar"), id = replying || editing, m = id && findMsg(id);
    if (!m) {
      b.hidden = true;
      b.innerHTML = "";
      return;
    }
    b.hidden = false;
    b.innerHTML = `<div><b>${editing ? "Editing your message" : "Replying to " + (m.dir === "out" ? "yourself" : esc3(dn(C.get(m.pk))))}</b><span>${esc3(prev({ ...m, dir: "in" }).slice(0, 100))}</span></div><button type="button" data-act="ctxclear" title="Cancel">\u2715</button>`;
  }
  function clearCtx() {
    replying = null;
    editing = null;
    renderCtx();
  }
  function setCtx(kind, id) {
    replying = kind === "reply" ? id : null;
    editing = kind === "edit" ? id : null;
    renderCtx();
    const i4 = $("#inp");
    if (kind === "edit") i4.value = findMsg(id).text;
    i4.focus();
  }
  async function doReact(id, e) {
    const m = findMsg(id);
    if (!m) return;
    const c = C.get(m.pk);
    m.rx = { ...m.rx || {} };
    const next = m.rx[eng.pk] === e ? "" : e;
    if (next) m.rx[eng.pk] = next;
    else delete m.rx[eng.pk];
    await msgPut(m);
    closePan();
    renderChat();
    if (c && !isGuide(c)) eng.control(c.pk, "react", { id: m.id, emoji: next });
  }
  async function doEdit(v) {
    const m = findMsg(editing);
    editing = null;
    if (!m || m.dir !== "out") return clearCtx();
    const c = C.get(m.pk);
    m.text = v;
    m.editedAt = now3();
    await msgPut(m);
    $("#inp").value = "";
    drafts[sel] = "";
    syncSend();
    clearCtx();
    renderChat();
    renderList();
    if (!isGuide(c)) eng.control(c.pk, "edit", { id: m.id, text: v });
  }
  async function delForMe(id) {
    const m = findMsg(id);
    if (!m) return;
    m.gone = true;
    m.text = "";
    m.audio = null;
    m.data = null;
    await msgPut(m);
    closePan();
    all();
  }
  async function delForAll(id) {
    const m = findMsg(id);
    if (!m) return;
    const c = C.get(m.pk);
    m.recalled = true;
    m.text = "";
    m.audio = null;
    m.data = null;
    m.rx = {};
    await msgPut(m);
    closePan();
    all();
    if (!isGuide(c)) eng.control(c.pk, "del", { id: m.id });
  }
  function panReact(id) {
    pan(`<h3>React</h3><div class="emg big">${QUICK2.map((e) => `<button type="button" data-act="react" data-id="${esc3(id)}" data-e="${e}">${e}</button>`).join("")}</div><br><span class="pb g" data-act="closepan">Close</span>`);
  }
  function panMsg(id) {
    const m = findMsg(id);
    if (!m) return closePan();
    const c = C.get(m.pk), own = m.dir === "out", txt = m.kind === "text" && !m.recalled;
    pan(`<h3>Message</h3><div class="addr" style="font-family:var(--msg)">${esc3(prev({ ...m, dir: "in" }).slice(0, 160))}</div>
  ${own && txt ? `<span class="pb" data-act="medit" data-id="${esc3(id)}">Edit</span>` : ""}${txt ? `<span class="pb" data-act="mcopy" data-id="${esc3(id)}">Copy</span><span class="pb" data-act="mfwd" data-id="${esc3(id)}">Forward\u2026</span>` : ""}
  ${m.data ? `<span class="pb" data-act="savefile" data-id="${esc3(id)}">Save ${m.kind === "img" ? "picture" : "file"}</span>` : ""}
  <span class="pb" data-act="mdelme" data-id="${esc3(id)}">Delete for me</span>${own && !m.recalled && c && !isGuide(c) ? `<span class="pb" style="color:var(--bad)" data-act="mdelall" data-id="${esc3(id)}">Delete for everyone\u2026</span>` : ""}
  <br><span class="pb g" data-act="closepan">Close</span>`);
  }
  function panFwd(id) {
    const list = known().filter((c) => !isGuide(c)).sort((a, b) => (b.ts || 0) - (a.ts || 0));
    pan(`<h3>Forward to\u2026</h3>${list.map((c) => `<div class="row" data-act="fwdgo" data-pk="${c.pk}" data-id="${esc3(id)}">${av(c, "sm")}<div class="nm"><b>${esc3(dn(c))}</b></div></div>`).join("") || '<div class="empty">No other chats yet.</div>'}<br><span class="pb g" data-act="closepan">Cancel</span>`);
  }
  function panEmoji() {
    pan(`<h3>Emoji</h3><div class="emg">${EMOJI.map((e) => `<button type="button" data-act="emo" data-e="${e}">${e}</button>`).join("")}</div><br><span class="pb g" data-act="closepan">Close</span>`);
  }
  async function checkUpdate() {
    if (!WEB) return false;
    try {
      const v = await (await fetch("version.json?_=" + Date.now(), { cache: "no-store" })).json(), newer = !!v.build && v.build !== BUILD;
      $("#upd").hidden = !newer;
      if (newer && autoUpdateOk(v)) {
        try {
          localStorage.setItem("tx-auto-try", JSON.stringify({ build: v.build, at: Date.now() }));
          localStorage.setItem("tx-updated", JSON.stringify({ ver: v.version, build: v.build, at: Date.now() }));
        } catch (e) {
        }
        applyUpdate();
      }
      return newer;
    } catch (e) {
      return false;
    }
  }
  function autoUpdateOk(v) {
    if (navigator.webdriver) return false;
    try {
      const t = JSON.parse(localStorage.getItem("tx-auto-try") || "null");
      if (t && t.build === v.build && Date.now() - t.at < 36e5) return false;
    } catch (e) {
    }
    if ($("#pan").classList.contains("on") || pendingAtt) return false;
    for (const i4 of document.querySelectorAll("#inp,[data-reply],#myname")) if ((i4.value || "").trim()) return false;
    return true;
  }
  function updatedBanner() {
    let j = null;
    try {
      j = JSON.parse(localStorage.getItem("tx-updated") || "null");
    } catch (e) {
    }
    if (!j) return;
    if (j.build === BUILD) {
      const b = $("#updone");
      b.textContent = "\u2713 Updated to the latest version" + (VERSION ? " (" + VERSION + ")" : "");
      b.hidden = false;
      setTimeout(() => {
        b.hidden = true;
      }, 6e3);
    }
    if (j.build === BUILD || Date.now() - j.at > 36e5) {
      try {
        localStorage.removeItem("tx-updated");
      } catch (e) {
      }
    }
  }
  async function applyUpdate() {
    try {
      for (const r of await navigator.serviceWorker.getRegistrations()) await r.unregister();
      for (const k of await caches.keys()) await caches.delete(k);
    } catch (e) {
    }
    location.reload();
  }
  var ALERTS_URL = true ? "https://transmit-alerts.dumbdonkey.workers.dev" : "";
  var b64uBytes = (s) => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0));
  var AND = typeof window !== "undefined" && window.TxAndroid && typeof window.TxAndroid.alertsReady === "function" ? window.TxAndroid : null;
  var andSync = () => {
    try {
      if (AND && eng.pk) AND.setAccount(eng.npub);
    } catch (e) {
    }
  };
  var alertsPossible = () => !!AND || WEB && !!ALERTS_URL && "serviceWorker" in navigator && "PushManager" in window && "Notification" in window;
  var alertsNeeded = () => AND ? !navigator.webdriver && !AND.alertsReady() : alertsPossible() && !navigator.webdriver && Notification.permission !== "denied" && !(S.alerts === true && Notification.permission === "granted");
  var isStandalone = () => {
    if (AND) return true;
    try {
      return matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
    } catch (e) {
      return false;
    }
  };
  var isIOS = () => /iPhone|iPad|iPod/.test(navigator.userAgent) || navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;
  var installNeeded = () => WEB && !navigator.webdriver && !isStandalone() && (!!deferredInstall || isIOS());
  function panInstallHelp() {
    pan(`${head("Add to Home Screen")}<p style="color:var(--tx);font-size:16px;line-height:1.5;margin:4px 4px 10px">Do this once and Transmit opens like a normal app, and can alert you.</p><div class="grp">${rowH("share", "1. Tap the Share button", "The square with an arrow, at the bottom of Safari", "", "", "st")}${rowH("down", '2. Tap "Add to Home Screen"', "Scroll down the list to find it", "", "", "st")}${rowH("phone", "3. Open Transmit from the new icon", "Use that icon from now on, not the browser", "", "", "st")}</div><span class="pb on" data-act="closepan">Got it</span>`, true);
  }
  async function installGo() {
    if (deferredInstall) {
      const d = deferredInstall;
      deferredInstall = null;
      try {
        d.prompt();
        await d.userChoice;
      } catch (e) {
      }
      renderList();
      return;
    }
    panInstallHelp();
  }
  var askNext = null;
  function panAlertsAsk(next) {
    askNext = next;
    pan(`${head("Get alerts")}<p style="color:var(--tx);font-size:16px;line-height:1.5;margin:4px 4px 6px">Turn on alerts and your phone tells you when someone writes to you, even when Transmit is closed.</p><p class="warn" style="margin:0 4px 10px">The alert only says "New message". It never shows who wrote or what it says.</p><div class="msgline" id="askmsg"></div><span class="pb on" data-act="askon">Turn on alerts</span>`, true);
  }
  function askDone() {
    const n = askNext;
    askNext = null;
    renderList();
    if (n) n();
    else closePan();
  }
  var afterActivate = () => {
    andInvite();
    const next = pendingInvite ? openPendingInvite : panNudge;
    return alertsNeeded() ? panAlertsAsk(next) : next();
  };
  async function alertsSub() {
    try {
      return await (await navigator.serviceWorker.ready).pushManager.getSubscription();
    } catch (e) {
      return null;
    }
  }
  async function alertsCall(path, body) {
    const r = await fetch(ALERTS_URL + path, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(j.error || "the alert helper said no (" + r.status + ")");
    return j;
  }
  async function andAlertsOn() {
    andSync();
    AND.enableAlerts();
    for (let i4 = 0; i4 < 180; i4++) {
      if (AND.alertsReady()) return;
      await new Promise((r) => setTimeout(r, 500));
    }
    throw new Error("Alerts are not on yet. Tap Turn on alerts and choose Allow when Android asks.");
  }
  async function alertsOn() {
    if (AND) {
      await andAlertsOn();
      S.alerts = true;
      S.alertsAt = Date.now();
      await saveSettings();
      return;
    }
    if (await Notification.requestPermission() !== "granted") throw new Error("Notifications are blocked for this app. Allow them in your browser settings, then try again.");
    const reg = await navigator.serviceWorker.ready, key = (await (await fetch(ALERTS_URL + "/vapid")).json()).key;
    const sub = await reg.pushManager.getSubscription() || await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64uBytes(key) });
    await alertsCall("/subscribe", { proof: eng.proof("sub", sub.endpoint), sub: sub.toJSON() });
    S.alerts = true;
    S.alertsAt = Date.now();
    await saveSettings();
  }
  async function alertsOff() {
    if (AND) {
      AND.disableAlerts();
      S.alerts = false;
      await saveSettings();
      return;
    }
    const sub = await alertsSub();
    if (sub) {
      try {
        await alertsCall("/unsubscribe", { proof: eng.proof("unsub", sub.endpoint) });
      } catch (e) {
      }
      try {
        await sub.unsubscribe();
      } catch (e) {
      }
    }
    S.alerts = false;
    await saveSettings();
  }
  async function alertsRefresh() {
    if (AND) {
      andSync();
      return;
    }
    if (!alertsPossible() || S.alerts !== true || Notification.permission !== "granted") return;
    const sub = await alertsSub();
    if (!sub) {
      try {
        await alertsOn();
      } catch (e) {
      }
      return;
    }
    if (S.alertsAt && Date.now() - S.alertsAt < 864e5) return;
    try {
      await alertsCall("/subscribe", { proof: eng.proof("sub", sub.endpoint), sub: sub.toJSON() });
      S.alertsAt = Date.now();
      await saveSettings();
    } catch (e) {
    }
  }
  async function alertsCard() {
    if (AND) {
      const on3 = AND.alertsReady();
      return `<div class="bkcard ${on3 ? "bk-ok" : "bk-off"}"><i></i><span><b>Alerts are ${on3 ? "ON" : "OFF"} for this phone</b><small>${on3 ? esc3(AND.status() || "Works even when Transmit is closed") : 'Get a "New message" alert even when Transmit is closed'}</small></span></div>${on3 ? '<span class="pb on" data-act="alertsoff">Turn alerts off</span>' : '<span class="pb on" data-act="alertson">Turn alerts on</span>'}<div class="msgline" id="almsg"></div>`;
    }
    if (!WEB) return "";
    if (!ALERTS_URL) return `<span class="pb ${S.webAlerts === true && "Notification" in window && Notification.permission === "granted" ? "on" : "g"}" data-act="webalerts">Alerts while open in the background: ${S.webAlerts === true && "Notification" in window && Notification.permission === "granted" ? "On" : "Off"}</span>`;
    if (!alertsPossible()) return `<div class="warn">Alerts when the app is closed need a browser that supports them. On an iPhone, first add Transmit to your home screen (Share, then Add to Home Screen) and open it from there.</div>`;
    if (Notification.permission === "denied") return `<div class="bkcard bk-err"><i></i><span><b>Alerts are blocked</b><small>Allow notifications for this app in your browser settings.</small></span></div>`;
    const on2 = S.alerts === true && !!await alertsSub() && Notification.permission === "granted";
    return `<div class="bkcard ${on2 ? "bk-ok" : "bk-off"}"><i></i><span><b>Alerts are ${on2 ? "ON" : "OFF"} for this device</b><small>${on2 ? "Works even when Transmit is closed" : 'Get a "New message" alert even when Transmit is closed'}</small></span></div>${on2 ? '<span class="pb on" data-act="alertsoff">Turn alerts off</span><span class="pb" data-act="alertstest">Send me a test alert</span>' : '<span class="pb on" data-act="alertson">Turn on alerts</span>'}${on2 ? `<label>Vibration</label>${[["ping", "Ping"], ["double", "Double"], ["long", "Long"], ["off", "Off"]].map(([v, l]) => `<span class="pb ${(S.alertVibe || "ping") === v ? "on" : "g"}" data-act="avibe" data-v="${v}">${l}</span>`).join("")}<div class="warn" style="font-size:12.5px">Sound: Android picks it for each app. To choose your own, go to Android Settings, Apps, Transmit, Notifications.</div>` : ""}<div class="warn">You get a short "New message" alert, up to about a minute after a message arrives. It never shows who wrote or what it says. Alerts also ring for chats you muted, but not during Do not disturb.</div><div class="warn" style="font-size:12.5px"><b style="color:var(--tx)">How it works:</b> a small free helper on Cloudflare watches the relays for your address. It can see <i>that</i> something arrived and <i>when</i>. It can never read a message. Turn this off any time and the helper forgets this device.</div><div class="msgline" id="almsg"></div>`;
  }
  function webNotify(title, tag) {
    if (!WEB || !document.hidden || S.webAlerts !== true || !("Notification" in window) || Notification.permission !== "granted") return;
    navigator.serviceWorker?.ready.then((r) => r.showNotification(title, { tag, renotify: true, icon: "icons/icon192.png", badge: "icons/icon48.png" })).catch(() => {
    });
  }
  var urls = /* @__PURE__ */ new Map();
  function blobUrl(m) {
    let u = urls.get(m.id);
    if (!u) {
      const bin = atob(m.data), a = new Uint8Array(bin.length);
      for (let i4 = 0; i4 < bin.length; i4++) a[i4] = bin.charCodeAt(i4);
      u = URL.createObjectURL(new Blob([a], { type: m.mime }));
      urls.set(m.id, u);
    }
    return u;
  }
  function putMsg(msg) {
    const arr = M2.get(msg.pk) || M2.set(msg.pk, []).get(msg.pk), i4 = arr.findIndex((x) => x.id === msg.id);
    if (i4 >= 0) arr[i4] = msg;
    else {
      let k = arr.length;
      while (k > 0 && arr[k - 1].t > msg.t) k--;
      arr.splice(k, 0, msg);
    }
  }
  var kb = (n) => n >= 1e6 ? (n / 1e6).toFixed(1) + " MB" : Math.max(1, Math.round(n / 1e3)) + " KB";
  async function toB64(blob) {
    const a = new Uint8Array(await blob.arrayBuffer());
    let r = "";
    for (let i4 = 0; i4 < a.length; i4 += 8192) r += String.fromCharCode.apply(null, a.subarray(i4, i4 + 8192));
    return btoa(r);
  }
  var stamp = () => {
    const d = /* @__PURE__ */ new Date(), z = (n) => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())} ${z(d.getHours())}${z(d.getMinutes())}`;
  };
  async function prepAtt(f) {
    if (!f.size) return { error: "That file is empty." };
    const isImg = IMG_TYPES.includes(f.type);
    if (!isImg) {
      if (f.size > ATT_MAX) return { error: `That file is ${kb(f.size)}. Transmit sends files up to ${kb(ATT_MAX)}. For anything bigger, put it on a shared drive and paste the link.` };
      return { name: f.name || "file", mime: f.type || "application/octet-stream", size: f.size, data: await toB64(f), preview: null };
    }
    let name = f.name && f.name !== "image.png" ? f.name : `Screenshot ${stamp()}.png`, blob = f, mime = f.type;
    let bmp;
    try {
      bmp = await createImageBitmap(f);
    } catch (e) {
      return { error: "That picture could not be opened." };
    }
    const big = Math.max(bmp.width, bmp.height), keep = f.size <= 3e5 && big <= 1600 || f.type === "image/gif" && f.size <= ATT_MAX;
    if (!keep) {
      let max = Math.min(1600, big), q2 = 0.85;
      for (let i4 = 0; i4 < 8; i4++) {
        const k = max / big, cv = document.createElement("canvas");
        cv.width = Math.max(1, Math.round(bmp.width * k));
        cv.height = Math.max(1, Math.round(bmp.height * k));
        const g = cv.getContext("2d");
        g.fillStyle = "#fff";
        g.fillRect(0, 0, cv.width, cv.height);
        g.drawImage(bmp, 0, 0, cv.width, cv.height);
        blob = await new Promise((ok) => cv.toBlob(ok, "image/jpeg", q2));
        mime = "image/jpeg";
        if (blob.size <= 3e5) break;
        max = Math.round(max * 0.8);
        q2 = Math.max(0.6, q2 - 0.05);
      }
      name = name.replace(/\.[a-z0-9]+$/i, "") + ".jpg";
    }
    if (blob.size > ATT_MAX) return { error: "That picture is too big to send." };
    return { name, mime, size: blob.size, data: await toB64(blob), preview: URL.createObjectURL(blob), img: true };
  }
  var pendingAtt = null;
  async function attach(f) {
    const c = C.get(sel);
    if (!f || !c) return error();
    if (isGuide(c)) return guideSay("Pictures and files are for real people. Add someone, then press Attach or paste a screenshot.");
    if (c.removed) return error();
    const p = await prepAtt(f);
    if (p.error) {
      pan(`<h3>Cannot send that</h3><p class="warn" style="color:var(--tx)">${esc3(p.error)}</p><span class="pb g" data-act="closepan">OK</span>`);
      return error();
    }
    pendingAtt = { ...p, to: sel };
    panAtt();
  }
  function panAtt() {
    const p = pendingAtt, c = C.get(p.to);
    if (!p || !c) return closePan();
    pan(`<h3>Send to ${esc3(dn(c))}</h3>${p.img ? `<img class="bigimg" src="${p.preview}" alt="">` : `<div class="afile" style="margin:10px 0"><span class="afi">${ICO.file}</span><span class="afn"><b>${esc3(p.name)}</b><small>${kb(p.size)}</small></span></div>`}<div class="warn">${esc3(p.name)} \xB7 ${kb(p.size)}${p.img ? "" : " \xB7 files are saved by the other person, never opened automatically"}</div><label>Add a message (optional)</label><input type="text" id="acap" maxlength="500" autocomplete="off" placeholder="Say something about it"><span class="pb on" data-act="attsend">Send</span><span class="pb g" data-act="attcancel">Cancel</span>`);
    $("#acap").addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        sendAtt();
      }
    });
    $("#acap").focus();
  }
  function sendAtt() {
    const p = pendingAtt;
    if (!p) return;
    pendingAtt = null;
    const caption = ($("#acap")?.value || "").trim(), reply = replying;
    clearCtx();
    closePan();
    doSend({ kind: "file", name: p.name, mime: p.mime, data: p.data, size: p.size, caption, reply }, p.to);
  }
  function saveAtt(id) {
    const m = findMsg(id);
    if (!m || !m.data) return;
    if (AND && AND.saveFile) {
      AND.saveFile(m.name || "file", m.mime || "application/octet-stream", m.data);
      return;
    }
    const a = document.createElement("a");
    a.href = blobUrl(m);
    a.download = m.name || "file";
    document.body.appendChild(a);
    a.click();
    a.remove();
  }
  function viewImg(id) {
    const m = findMsg(id);
    if (!m || !m.data) return;
    pan(`<h3>${esc3(m.name)}</h3><img class="bigimg" src="${blobUrl(m)}" alt="${esc3(m.name)}"><div class="warn">${kb(m.size)}${m.text ? " \xB7 " + esc3(m.text) : ""}</div><span class="pb on" data-act="savefile" data-id="${esc3(m.id)}">Save picture</span><span class="pb g" data-act="closepan">Close</span>`);
  }
  async function doSend(opts, pk = sel) {
    const c = C.get(pk);
    if (!c) {
      error();
      return;
    }
    if (isGuide(c)) {
      if (opts.kind === "voice") return guideSay("Voice messages are for real people. Add someone, then hold the mic button to talk to them.");
      if (opts.kind === "page") return guideSay("The Page button rings another person's device with a bell and a flashing banner. Try it with someone you have added.");
      return guideAsk(opts.text || "");
    }
    const { m, done } = await eng.send(c.pk, opts);
    putMsg(m);
    c.ts = m.t;
    c.read = m.t;
    dv[c.pk] = 0;
    contactPut(c);
    carriage();
    bell();
    all();
    done.then(() => {
      if (m.sent === 0) error();
      if (sel === c.pk) renderChat();
      renderList();
    });
  }
  function sendText() {
    const i4 = $("#inp"), v = i4.value.trim();
    if (!v || !sel) return;
    if (editing) return doEdit(v);
    const reply = replying;
    i4.value = "";
    drafts[sel] = "";
    syncSend();
    clearCtx();
    doSend({ text: v, reply });
  }
  function quickReply(pk) {
    const i4 = document.querySelector(`[data-reply="${pk}"]`), v = i4 && i4.value.trim();
    if (!v) return;
    i4.value = "";
    delete qdrafts[pk];
    doSend({ text: v }, pk);
  }
  function sendPage() {
    if (!sel) return error();
    if (Date.now() - lastPage < 8e3) return error();
    lastPage = Date.now();
    doSend({ kind: "page" });
  }
  async function micStart() {
    if (!sel || rec || micHeld) return;
    micHeld = true;
    micDownAt = Date.now();
    micClick = false;
    try {
      const r = await startRec((ms) => {
        $("#inp").placeholder = `Recording ${(ms / 1e3).toFixed(1)}s\u2026`;
        if (ms >= 14800) micEnd(false);
      });
      if (!micHeld) {
        r.cancel();
        return;
      }
      rec = r;
      recOn();
      $("#mic").classList.add("rec");
      $("#miclbl").textContent = micClick ? "Click to send" : "Release to send";
    } catch (e) {
      micHeld = false;
      $("#log").insertAdjacentHTML("beforeend", '<div class="sysline bad">The microphone is blocked. Allow it for this extension, then try again.</div>');
      error();
    }
  }
  async function micEnd(cancel) {
    const r = rec;
    micHeld = false;
    micClick = false;
    rec = null;
    $("#mic").classList.remove("rec");
    $("#miclbl").textContent = "Hold to talk";
    syncComposer();
    if (!r) return;
    recOff();
    const out = await (cancel ? r.cancel() : r.stop());
    if (!out || out.tooShort) return;
    if (out.tooBig) {
      $("#log").insertAdjacentHTML("beforeend", '<div class="sysline bad">That clip is too long. Keep it under 15 seconds.</div>');
      return error();
    }
    doSend({ kind: "voice", audio: out.audio, mime: out.mime, ms: out.ms });
  }
  function pan(h, sheet = false) {
    $("#pan").innerHTML = `<div class="pcard">${sheet ? '<div class="grab"></div>' : ""}${h}</div>`;
    $("#pan").classList.toggle("sheetm", !!sheet);
    $("#pan").classList.add("on");
  }
  function closePan() {
    scanStop();
    $("#pan").classList.remove("on", "sheetm");
  }
  var IC = { logout: "M10 4H5v16h5M14 8l4 4-4 4M18 12H9", x: "M6 6l12 12M18 6L6 18", bell: "M6 16V11a6 6 0 0112 0v5l1.5 2h-15zM10 20h4", moon: "M20 14A8 8 0 1110 4a6 6 0 0010 10z", link: "M10 14a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.7l-1 1M14 10a4 4 0 00-5.7 0l-3 3a4 4 0 005.7 5.7l1-1", eye: "M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 15a3 3 0 100-6 3 3 0 000 6", pen: "M4 20l4-1 11-11-3-3L5 16zM14 6l3 3", phone: "M8 3h8a1 1 0 011 1v16a1 1 0 01-1 1H8a1 1 0 01-1-1V4a1 1 0 011-1zM11 18h2", pin: "M12 17v5M8 3h8l-1 7 3 4H6l3-4z", mute: "M5 9v6h4l5 4V5L9 9zM18 9l4 6M22 9l-4 6", arch: "M3 5h18v4H3zM5 9v10h14V9M10 13h4", unread: "M4 6h16v12H4zM4 7l8 6 8-6", block: "M12 3a9 9 0 100 18 9 9 0 000-18zM5.6 5.6l12.8 12.8", trash: "M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13", copy: "M9 9h11v11H9zM5 15V5h10", key: "M15 8a4 4 0 11-3 6.6L4 22v-3h3v-3h3l2.4-2.4", share: "M12 15V3M7 8l5-5 5 5M5 14v6h14v-6", down: "M12 4v12M7 11l5 5 5-5M5 20h14", sync: "M20 8a8 8 0 00-14-2M4 4v4h4M4 16a8 8 0 0014 2M20 20v-4h-4", chip: "M6 6h12v12H6zM9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4", type: "M5 5h14M12 5v14M9 19h6", lock: "M5 11h14v9H5zM8 11V8a4 4 0 018 0v3", dev: "M3 5h12v9H3zM7 18h4M19 8h-1v10h1z", qr: "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h3v3h-3zM20 14v6h-6", sig: "M3 13.5L17 6.5 13.2 19 11.2 14zM15.5 3a8.5 8.5 0 015.5 5.5" };
  var svg = (k) => `<svg viewBox="0 0 24 24"><path d="${IC[k]}"/></svg>`;
  var tgH = (on2) => `<i class="tg ${on2 ? "on" : ""}"></i>`;
  var rowH = (ic, title, sub, right = "", attrs = "", cls = "") => `<div class="row2 ${cls}" ${attrs}><span class="ic2">${svg(ic)}</span><span class="t">${title}${sub ? `<small>${sub}</small>` : ""}</span>${right ? `<span class="v">${right}</span>` : ""}</div>`;
  var switchRow = (ic, title, sub, on2, act) => rowH(ic, title, sub, tgH(on2), `data-act="${act}"`);
  var segH = (act, opts, cur2) => `<div class="seg2">${opts.map(([v, l]) => `<span class="${String(cur2) === String(v) ? "on" : ""}" data-act="${act}" data-v="${v}">${l}</span>`).join("")}</div>`;
  var head = (t) => `<div class="hd"><h3>${t}</h3><div class="xb" data-act="closepan">${svg("x")}</div></div>`;
  var b64u = (t) => {
    let r = "";
    new TextEncoder().encode(t).forEach((x) => {
      r += String.fromCharCode(x);
    });
    return btoa(r).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  };
  var unb64u = (t) => new TextDecoder().decode(Uint8Array.from(atob(t.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0)));
  var makeInvite = () => "TX1-" + b64u(JSON.stringify({ v: 1, n: myName || "", k: eng.npub }));
  var INVITE_RE = /TX1-[A-Za-z0-9_-]{20,}/;
  function parseInvite(text) {
    const t = String(text || "").trim();
    if (!t) return null;
    const m = t.match(INVITE_RE);
    if (m) {
      try {
        const j = JSON.parse(unb64u(m[0].slice(4))), pk2 = parseAddress(j.k);
        if (pk2) return { pk: pk2, name: String(j.n || "").replace(/[\u0000-\u001f]/g, "").slice(0, 40), invite: true };
      } catch (e) {
      }
      return { error: "That invite looks damaged. Ask them to send it again." };
    }
    const pk = parseAddress((t.match(/npub1[a-z0-9]{50,}/i) || [t])[0]);
    return pk ? { pk, name: "" } : null;
  }
  var invMode = "new";
  var inviteLink = () => WEB_URL + "android.html#" + makeInvite();
  var inviteMessage = () => invMode === "have" ? `Add me on Transmit: open Transmit, tap New, then Scan or Paste, and use this code:
${makeInvite()}` : `Hi! I'm using Transmit, a private messenger with no accounts. Open this link on your phone to install it and join me:
${inviteLink()}`;
  function qrSvg(text) {
    const q2 = qrcode_default(0, "M");
    q2.addData(text);
    q2.make();
    return styledQrSvg(q2);
  }
  var pendingInvite = null;
  var deferredInstall = null;
  var INV_KEY = "tx-pending-invite";
  var invStash = (t) => {
    try {
      if (t) localStorage.setItem(INV_KEY, JSON.stringify({ t, at: Date.now() }));
      else localStorage.removeItem(INV_KEY);
    } catch (e) {
    }
  };
  if (WEB && INVITE_RE.test(location.hash)) {
    pendingInvite = decodeURIComponent(location.hash.slice(1));
    invStash(pendingInvite);
    try {
      history.replaceState(null, "", location.pathname + location.search);
    } catch (e) {
    }
  } else if (WEB) {
    try {
      const j = JSON.parse(localStorage.getItem(INV_KEY) || "null");
      if (j && j.t && Date.now() - j.at < 7 * 864e5) pendingInvite = j.t;
      else if (j) invStash("");
    } catch (e) {
    }
  }
  var andInvite = () => {
    try {
      const t = AND && AND.pendingInvite ? String(AND.pendingInvite() || "") : "";
      if (t && INVITE_RE.test("#" + t) && !pendingInvite) {
        pendingInvite = t;
        invStash(t);
      }
    } catch (e) {
    }
  };
  andInvite();
  var appUpd = "";
  function andCheckUpdate() {
    try {
      if (AND && AND.updateInfo) {
        const v = String(AND.updateInfo() || "");
        if (v !== appUpd) {
          appUpd = v;
          renderList();
        }
      }
    } catch (e) {
    }
  }
  function andUpdatedNotice() {
    try {
      if (!AND) return;
      const v = String(AND.version()), prev2 = localStorage.getItem("tx-appver");
      localStorage.setItem("tx-appver", v);
      if (prev2 && prev2 !== v) {
        const b = $("#updone");
        b.textContent = "\u2713 Updated to the latest version (" + v + ")";
        b.hidden = false;
        setTimeout(() => {
          b.hidden = true;
        }, 6e3);
      }
    } catch (e) {
    }
  }
  if (AND) {
    setTimeout(() => {
      andUpdatedNotice();
      andCheckUpdate();
    }, 1500);
    setTimeout(andCheckUpdate, 9e3);
    setInterval(andCheckUpdate, 6e5);
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) {
        andCheckUpdate();
        setTimeout(andCheckUpdate, 6e3);
      }
    });
  }
  addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredInstall = e;
    try {
      renderList();
      if ($("#onb").classList.contains("on") && onb.step === "welcome") onb("welcome");
    } catch (er) {
    }
  });
  addEventListener("appinstalled", () => {
    deferredInstall = null;
    try {
      renderList();
      if ($("#onb").classList.contains("on") && (onb.step === "welcome" || onb.step === "howinst")) onb("installed");
    } catch (er) {
    }
  });
  function openPendingInvite() {
    const t = pendingInvite;
    if (!t) return;
    pendingInvite = null;
    invStash("");
    if (!myName) {
      pan(`<h3>Welcome to Transmit</h3><p class="warn" style="color:var(--tx)">${esc3((parseInvite(t) || {}).name || "Someone")} invited you. What should they call you?</p><label>Your name (they will see it)</label><input type="text" id="myname" maxlength="40" placeholder="e.g. Dana" autocomplete="off"><span class="pb on" data-act="invname" data-t="${esc3(t)}">Continue</span>`);
      $("#myname").focus();
      return;
    }
    panAdd("join", "", t);
  }
  var scanStream = null;
  var scanTimer = null;
  function scanStop() {
    clearInterval(scanTimer);
    scanTimer = null;
    if (scanStream) {
      scanStream.getTracks().forEach((t) => t.stop());
      scanStream = null;
    }
  }
  function decodeQr(src, w, h) {
    return (0, import_jsqr.default)(src, w, h)?.data || "";
  }
  async function panScan(err = "") {
    scanStop();
    pan(`${head("New chat")}${addSeg("scan")}<div class="camv"><video id="scanv" playsinline muted></video></div><div class="msgline ${err ? "bad" : ""}" id="scanmsg">${esc3(err || "Point the camera at the QR code on their screen.")}</div><span class="pb g" data-act="closepan">Cancel</span>`, true);
    try {
      scanStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: "environment" } }, audio: false });
    } catch (e) {
      const m = $("#scanmsg");
      if (m) {
        m.className = "msgline bad";
        m.textContent = "The camera is blocked or missing. Allow it for this app, or use Paste.";
      }
      return;
    }
    const v = $("#scanv");
    if (!v) return scanStop();
    v.srcObject = scanStream;
    await v.play().catch(() => {
    });
    const det = "BarcodeDetector" in window ? new BarcodeDetector({ formats: ["qr_code"] }) : null, cv = document.createElement("canvas"), g = cv.getContext("2d", { willReadFrequently: true });
    scanTimer = setInterval(async () => {
      if (!v.videoWidth) return;
      let text = "";
      try {
        if (det) text = (await det.detect(v))[0]?.rawValue || "";
        else {
          cv.width = v.videoWidth;
          cv.height = v.videoHeight;
          g.drawImage(v, 0, 0);
          const im = g.getImageData(0, 0, cv.width, cv.height);
          text = decodeQr(im.data, im.width, im.height);
        }
      } catch (e) {
      }
      if (!text) return;
      const r = parseInvite(text), m = $("#scanmsg");
      if (r && !r.error && r.pk !== eng.pk) {
        scanStop();
        bell();
        panAdd("join", "", text);
      } else if (m) {
        m.className = "msgline bad";
        m.textContent = r && r.pk === eng.pk ? "That is your own code." : "That QR code is not a Transmit invite.";
      }
    }, 300);
  }
  var addSeg = (which) => `<div class="seg">${[["code", "Code"], ["scan", "Scan"], ["join", "Paste"], ["group", "Group"]].map(([v, l]) => `<button type="button" data-act="addtab" data-v="${v}" class="${which === v ? "on" : ""}">${l}</button>`).join("")}</div>`;
  var outOK = false;
  function panLogout() {
    outOK = false;
    const has = !!bkStat?.at, st = ledState(bkStat, bkFolder), here = AND ? "phone" : "device";
    pan(`${head("Log out?")}<p class="warn" style="color:var(--tx);margin-top:0">This removes your account and all your chats from <b>this ${here}</b>. Nothing is deleted for the people you talked to.</p><div class="bkst ${has ? st.c : "r"}"><b>${esc3(has ? st.t : "NO BACKUP YET")}</b>${has ? "Last backup " + esc3(new Date(bkStat.at * 1e3).toLocaleString([], { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" })) : "You will not be able to get your chats back."}</div><span class="pb" data-act="outbk">Save a backup now</span><div class="chk" data-act="outchk"><i id="outbox"></i><span>I have a backup (or my 12 words), so I can log back in later.</span></div><span class="pb danger off" id="outgo" data-act="outgo">Log out</span><span class="pb g" data-act="closepan">Cancel</span><div class="msgline bad" id="wipemsg"></div>`, true);
  }
  function panDelete() {
    pan(`${head("Delete everything?")}<p class="warn" style="color:var(--tx);margin-top:0">This cannot be undone. It erases:</p><ul class="dl"><li>All chats and messages on this ${AND ? "phone" : "device"}</li><li>Your account key, so nobody can ever read your old messages again</li><li>Alerts for this ${AND ? "phone" : "device"} (turned off)</li><li>Invite codes you made but nobody used</li>${AND ? "<li>Backup files Transmit saved in Downloads</li>" : ""}</ul><p class="warn" style="font-size:12px">People you wrote to keep what they already received.${AND ? "" : " Backup files you saved yourself stay where you put them."}</p><input type="text" id="delconf" placeholder="Type DELETE to confirm" autocomplete="off" autocapitalize="characters" spellcheck="false"><span class="pb danger off" id="delgo" data-act="acctgo">Delete everything</span><span class="pb g" data-act="closepan">Cancel</span><div class="msgline bad" id="wipemsg"></div>`, true);
    $("#delconf").addEventListener("input", () => {
      $("#delgo").classList.toggle("off", $("#delconf").value.trim() !== "DELETE");
    });
  }
  async function wipeDevice(del) {
    const note = (t) => {
      const m = $("#wipemsg");
      if (m) {
        m.className = "msgline";
        m.textContent = t;
      }
    };
    note("Working\u2026");
    try {
      if (AND && AND.disableAlerts) AND.disableAlerts();
    } catch (e) {
    }
    try {
      await alertsOff();
    } catch (e) {
    }
    try {
      for (const k of await eng.codes()) await eng.markCodeUsed(k.h);
    } catch (e) {
    }
    try {
      if (del && AND && AND.deleteBackups) AND.deleteBackups();
    } catch (e) {
    }
    try {
      if (AND && AND.clearAccount) AND.clearAccount();
    } catch (e) {
    }
    try {
      if (!WEB && window.chrome && chrome.alarms) chrome.alarms.clear("sweep");
    } catch (e) {
    }
    try {
      await eng.stop();
    } catch (e) {
    }
    await wipeAll();
    try {
      localStorage.clear();
      sessionStorage.clear();
    } catch (e) {
    }
    try {
      for (const k of await caches.keys()) await caches.delete(k);
      for (const r of await navigator.serviceWorker.getRegistrations()) await r.unregister();
    } catch (e) {
    }
    location.reload();
  }
  async function panTeam(note = "") {
    scanStop();
    const t = await eng.team();
    if (!t) return pan(`${head("Team")}<p class="warn" style="margin-top:0">A team is one list of everyone you work with, so people can find each other without trading codes. Only the owner adds or removes people.</p><label>Name your team</label><input type="text" id="tname" maxlength="40" value="My team" autocomplete="off"><span class="pb on" data-act="teamcreate">Create a team</span><p class="warn" style="font-size:12px">Already on a team? Ask the owner for a team code, then use <b>Enter a code</b>.</p><span class="pb g" data-act="addmenu">\u2039 Back</span>`, true);
    let fresh2 = t;
    if (!t.owner) {
      try {
        fresh2 = await eng.teamRefresh() || t;
      } catch (e) {
      }
    }
    const ownerPk = t.owner ? eng.pk : t.ownerPk, me = eng.pk, mem = fresh2.members || [];
    const rows = mem.map((m) => {
      const c = C.get(m.k), nm = m.k === me ? myName || "You" : m.n || c && dn(c) || "Someone", role = m.k === ownerPk ? "Team owner" : "Team member";
      const st = m.k === me ? '<span class="pill">you</span>' : c && c.status === "known" ? '<span class="pill">connected</span>' : `<span class="pbtn on" data-act="teamadd" data-k="${m.k}" data-n="${esc3(m.n || "")}">Add</span>`;
      return `<div class="tm"><span class="av">${esc3(nm.slice(0, 1).toUpperCase())}</span><span class="t">${esc3(nm)}<small>${role}</small></span>${st}${t.owner && m.k !== me ? `<span class="pbtn" data-act="teamrm" data-k="${m.k}" title="Remove from the team">\u2715</span>` : ""}</div>`;
    }).join("");
    let owner = "";
    if (t.owner) {
      const reqs = (t.reqs || []).map((r) => `<div class="tm"><span class="av">${esc3((r.n || "?").slice(0, 1).toUpperCase())}</span><span class="t">${esc3(r.n || "Someone")}<small>Wants to join</small></span><span class="pbtn on" data-act="teamapprove" data-k="${r.k}">Approve</span><span class="pbtn" data-act="teamdecline" data-k="${r.k}">No</span></div>`).join("");
      const k = (await eng.codes()).filter((x) => x.team && x.team.tid === t.tid).sort((a, b) => b.at - a.at)[0];
      owner = (reqs ? `<div class="sec">Waiting for your OK</div><div class="grp">${reqs}</div>` : "") + `<div class="sec">Add someone to the team</div><div class="grp"><div class="pcardin">${k ? `<div class="codebox" data-act="codecopy2" data-code="${esc3(fmtCode(k.code))}" style="font-size:26px;padding:14px 8px">${esc3(fmtCode(k.code))}</div><span class="pb on" data-act="teamshare">Send team code</span><p class="warn" style="font-size:11.5px;text-align:center">Good for 24 hours, one person. They enter it, then you approve them here.</p>` : '<p class="warn" style="margin-top:0">Make a team code and send it. They enter it, then you approve them here.</p>'}<span class="pb ${k ? "" : "on"}" data-act="teammake">${k ? "Make a new team code" : "Make a team code"}</span></div></div>`;
    }
    const wait = !t.owner && !mem.some((m) => m.k === me) ? '<div class="bkst a"><b>WAITING</b>The team owner has not approved you yet. Pull to refresh in a bit.</div>' : "";
    pan(`${head(esc3(fresh2.name || "Team"))}${note ? `<div class="msgline">${esc3(note)}</div>` : ""}${wait}<div class="grp">${rows || '<div class="row2 st"><span class="t">No one here yet</span></div>'}</div>${owner}${t.owner ? "" : '<span class="pb g" data-act="teamrefresh">Refresh the list</span><span class="pb g" data-act="teamleave">Leave this team</span>'}<span class="pb g" data-act="addmenu">\u2039 Back</span>`, true);
  }
  var foundCode = null;
  var codeUsedInfo = null;
  var codeLook = 0;
  var bigopt = (act, t, sub) => `<div class="bigopt" data-act="${act}"><b>${t}</b><small>${sub}</small></div>`;
  function panMenu() {
    scanStop();
    pan(`${head("Add someone")}<p class="warn" style="margin-top:0">Connect with a person using a short code. No scanning.</p>${bigopt("codeshow", "Share my code", "Get a code to send to them")}${bigopt("codeenter", "Enter a code", "They sent you one")}<div class="sec">Other</div><div class="grp"><div class="row2" data-act="addtab" data-v="group"><span class="t">Make a group chat</span><span class="v">\u203A</span></div><div class="row2" data-act="teamopen"><span class="t">Team<small>Everyone you work with, in one list</small></span><span class="v">\u203A</span></div></div>`, true);
  }
  async function panShare(err = "") {
    scanStop();
    const k = (await eng.codes()).filter((x) => !x.team).sort((a, b) => b.at - a.at)[0];
    const nameAsk = myName ? "" : `<label>Your name (they will see it)</label><input type="text" id="myname" maxlength="40" placeholder="e.g. Alex" autocomplete="off"><span class="pb on" data-act="savenamec">Save name</span><div class="msgline" id="namemsg"></div>`;
    let body;
    if (k) body = `<div class="codebox" id="codeshow" data-act="codecopy">${esc3(fmtCode(k.code))}</div><p class="warn" style="text-align:center">Send it by text, call, or in person.<br>Good for <b>24 hours</b>, or until they use it.</p><span class="pb on" data-act="codeshare">Send my code</span><p class="warn" style="font-size:11.5px;text-align:center">Tap the code to copy it. Sending also includes the link to get Transmit.</p><div class="bkst a" style="margin-top:12px"><b>WAITING</b>Not used yet \xB7 good until ${esc3(new Date(k.exp * 1e3).toLocaleString([], { weekday: "short", hour: "numeric", minute: "2-digit" }))}</div><div class="msgline" id="codemsg">${esc3(err)}</div><span class="pb g" data-act="codemake">Make a new code</span>`;
    else if (codeUsedInfo && C.get(codeUsedInfo.pk)) {
      const u = C.get(codeUsedInfo.pk);
      body = `<div class="codebox" style="opacity:.35">\xB7 \xB7 \xB7 \xB7 - \xB7 \xB7 \xB7 \xB7</div><div class="bkst g" style="margin-top:10px"><b>USED</b>${esc3(dn(u))} used your code. You are connected.</div><span class="pb on" data-act="open" data-pk="${u.pk}">Open chat with ${esc3(dn(u))}</span><span class="pb" data-act="codemake">Get a new code</span><p class="warn" style="font-size:11.5px">A code stops working the moment it is used.</p>`;
    } else body = `<p class="warn" style="text-align:center;margin-top:0">Make a code and send it to someone. They type it in and you are connected.</p><span class="pb on" data-act="codemake">Make a code</span><div class="msgline ${err ? "bad" : ""}" id="codemsg">${esc3(err)}</div>`;
    pan(`${head("Share my code")}${nameAsk}${body}<span class="pb g" data-act="addmenu">\u2039 Back</span>`, true);
  }
  function panEnter(err = "", prefill = "") {
    scanStop();
    foundCode = null;
    pan(`${head("Enter a code")}<p class="warn" style="text-align:center;margin-top:0">Type the code they sent you.</p><input type="text" id="cc" class="codein" placeholder="XXXX-XXXX" autocomplete="off" autocapitalize="characters" spellcheck="false" value="${esc3(prefill)}"><div id="codefound"></div><div class="msgline ${err ? "bad" : ""}" id="codemsg">${esc3(err)}</div><p class="warn" style="font-size:11.5px;text-align:center">You can also paste an invite link or an address here.</p><span class="pb g" data-act="addmenu">\u2039 Back</span>`, true);
    $("#cc").addEventListener("input", codeTyped);
    if (prefill) codeTyped();
    else $("#cc").focus();
  }
  async function codeTyped() {
    const inp = $("#cc");
    if (!inp) return;
    const raw = inp.value.trim();
    const box = $("#codefound"), msg = $("#codemsg");
    foundCode = null;
    box.innerHTML = "";
    msg.className = "msgline";
    msg.textContent = "";
    const row2 = (name, sub) => `<div class="grp" style="margin-top:6px"><div class="row2 st"><span class="av sm">${esc3((name || "?").slice(0, 1).toUpperCase())}</span><span class="t">${esc3(name || "Someone")}<small>${esc3(sub)}</small></span><span class="pill">found</span></div></div>`;
    if (raw.length > 12) {
      const r = parseInvite(raw);
      if (!r) {
        msg.className = "msgline bad";
        msg.textContent = "That is not a code, invite or address.";
        return;
      }
      if (r.error) {
        msg.className = "msgline bad";
        msg.textContent = r.error;
        return;
      }
      if (r.pk === eng.pk) {
        msg.className = "msgline bad";
        msg.textContent = "That is your own invite.";
        return;
      }
      foundCode = { pk: r.pk, name: r.name || "", paste: true };
      box.innerHTML = row2(r.name, npubOf(r.pk).slice(0, 22) + "\u2026") + (r.name ? "" : '<label>What do you call them?</label><input type="text" id="an" maxlength="24" placeholder="e.g. Dana" autocomplete="off">') + '<span class="pb on" data-act="codego">Connect</span>';
      return;
    }
    const v = normCode(raw).slice(0, 8);
    inp.value = v.length > 4 ? v.slice(0, 4) + "-" + v.slice(4) : v;
    if (v.length < 8) return;
    if (!validCode(v)) {
      msg.className = "msgline bad";
      msg.textContent = "Codes use the letters A to Z (not I or O) and the numbers 2 to 9.";
      return;
    }
    const my = ++codeLook;
    msg.textContent = "Looking\u2026";
    try {
      const info = await eng.lookupCode(v);
      if (my !== codeLook) return;
      if (info.pk === eng.pk) throw new Error("That is your own code.");
      foundCode = info;
      msg.textContent = "";
      box.innerHTML = row2(info.name, info.team ? "Team: " + info.team.name : "Found") + '<span class="pb on" data-act="codego">' + (info.team ? "Connect and ask to join the team" : "Connect") + "</span>";
    } catch (e) {
      if (my !== codeLook) return;
      msg.className = "msgline bad";
      msg.textContent = e.message || "Could not look that up.";
    }
  }
  async function codeGo() {
    const info = foundCode;
    if (!info) return;
    let nm = info.name;
    if (info.paste && !nm) {
      nm = ($("#an")?.value || "").trim();
      if (!nm) {
        $("#an")?.focus();
        return;
      }
    }
    const old = C.get(info.pk), c = { ...old || {}, pk: info.pk, name: old?.name || nm || "New contact", status: "known", pin: old?.pin || false, ts: old?.ts || 0, read: old?.read || 0, ai: old?.ai || false, theirName: old?.theirName || info.name || "" };
    C.set(info.pk, c);
    await contactPut(c);
    closePan();
    all();
    await open(info.pk);
    if (!info.paste) {
      try {
        await eng.useCode(info);
      } catch (e) {
      }
    }
    if (info.team) {
      try {
        if (await eng.teamJoin(info.pk, info.team.tid, info.team.name)) {
          const b = $("#updone");
          if (b) {
            b.textContent = "\u2713 You asked to join " + info.team.name + ". The owner will approve you.";
            b.hidden = false;
            setTimeout(() => {
              b.hidden = true;
            }, 8e3);
          }
        }
      } catch (e) {
      }
    }
    if (!old) doSend({ text: info.paste ? "Hi! I just joined Transmit through your invite." : "Hi! I just joined Transmit with your code." }, info.pk);
  }
  function panAdd(which = "join", err = "", prefill = "") {
    scanStop();
    if (which === "group") return panNewGroup();
    if (which === "scan") return panScan();
    if (which === "menu") return panMenu();
    if (which === "code") return panShare(err);
    const seg = addSeg(which);
    if (which === "invite") {
      pan(`${head("New chat")}${seg}
    ${myName ? "" : `<label>Your name (they will see it)</label><input type="text" id="myname" maxlength="40" placeholder="e.g. Alex" autocomplete="off"><span class="pb on" data-act="savename2">Save name</span><div class="msgline" id="namemsg"></div>`}
    <div class="seg" style="margin:6px 0 10px">${[["new", "New to Transmit"], ["have", "Has Transmit"]].map(([v, l]) => `<button type="button" data-act="invmode" data-v="${v}" class="${invMode === v ? "on" : ""}">${l}</button>`).join("")}</div>
    <p class="warn" style="text-align:center">${invMode === "have" ? "For someone who already has Transmit: they tap <b>New \u2192 Scan</b> in Transmit and scan this. It only adds you." : "For someone new: they scan this with their phone camera. It installs Transmit and adds you."}</p>
    <div class="qrbox" id="invqr">${qrSvg(invMode === "have" ? makeInvite() : inviteLink())}</div>
    <span class="pb on" data-act="copyinvmsg">Copy invite message</span><span class="pb" data-act="copyinv">${invMode === "have" ? "Copy code only" : "Copy link only"}</span><div class="msgline" id="invmsg"></div>
    <p class="warn" style="font-size:12.5px">The invite holds your name and your public address. It cannot be used to read your messages.</p>
    <span class="pb g" data-act="closepan">Close</span>`, true);
      return;
    }
    pan(`${head("New chat")}${seg}<p class="warn">Paste an invite link or code, or an address (it starts with npub1).</p>
  <label>Invite or address</label><input type="text" id="aa" placeholder="Paste a link, an invite (TX1-\u2026) or an address (npub1\u2026)" autocomplete="off" value="${esc3(prefill)}">
  <div id="foundbox"></div>
  <label>What do you call them?</label><input type="text" id="an" placeholder="e.g. Dana" maxlength="24" autocomplete="off">
  <div class="msgline bad" id="adderr">${esc3(err)}</div><span class="pb on" data-act="addsave">Start chat</span><span class="pb g" data-act="closepan">Cancel</span>`, true);
    $("#aa").addEventListener("input", detectInvite);
    $("#aa").addEventListener("paste", () => setTimeout(detectInvite, 0));
    if (prefill) detectInvite();
    $(prefill ? "#an" : "#aa").focus();
  }
  function detectInvite() {
    const r = parseInvite($("#aa").value), box = $("#foundbox");
    if (!box) return;
    if (!r) {
      box.innerHTML = "";
      return;
    }
    if (r.error) {
      box.innerHTML = `<div class="bkst r"><b>${esc3(r.error)}</b></div>`;
      return;
    }
    if (r.pk === eng.pk) {
      box.innerHTML = '<div class="bkst r"><b>That is your own invite</b>Send it to someone else.</div>';
      return;
    }
    box.innerHTML = `<div class="bkst g" style="margin-top:8px"><b>${r.invite ? "INVITE FOUND" : "ADDRESS FOUND"}${r.name ? ": " + esc3(r.name) : ""}</b>${esc3(npubOf(r.pk).slice(0, 22))}\u2026${C.get(r.pk) && C.get(r.pk).status === "known" ? "<br>You already have a chat with them." : ""}</div>`;
    const an = $("#an");
    if (an && !an.value.trim() && r.name) an.value = r.name;
  }
  async function addSave() {
    const raw = $("#aa").value, r = parseInvite(raw), name = $("#an").value.trim();
    if (!r && validCode(normCode(raw))) return panEnter("", raw);
    if (!r) return panAdd("join", "That does not look like an invite or an address. Paste it again.", raw);
    if (r.error) return panAdd("join", r.error, raw);
    if (r.pk === eng.pk) return panAdd("join", "That is your own invite.", raw);
    if (!name) {
      $("#adderr").textContent = "Give them a name first.";
      $("#an").focus();
      return;
    }
    const old = C.get(r.pk), c = { ...old || {}, pk: r.pk, name, status: "known", pin: old?.pin || false, ts: old?.ts || 0, read: old?.read || 0, ai: old?.ai || /^claude/i.test(name), theirName: old?.theirName || r.name || "" };
    C.set(r.pk, c);
    await contactPut(c);
    closePan();
    all();
    await open(r.pk);
    if (r.invite && !old) doSend({ text: `Hi! I just joined Transmit through your invite.` }, r.pk);
  }
  async function panSet(reveal = false) {
    const st = eng.relayStatus(), advOpen = !!document.querySelector("#advd")?.open;
    const blocked = [...C.values()].filter((c) => c.status === "blocked");
    const wallOn = S.liveWall !== false && !calmMotion;
    const dndV = dndOn() ? S.dndUntil - now3() > 3600 ? "tomorrow" : 3600 : 0;
    pan(`${head("Settings")}
  <div class="grp"><div class="prof"><div class="pi"><input type="text" id="myname" maxlength="40" value="${esc3(myName)}" placeholder="Your name, e.g. Alex" autocomplete="off"><div class="addr">${esc3(eng.npub)}</div></div></div><div class="row2 st"><span class="t"><small>My address is how people reach you. Your name is what they see.</small></span><span class="pbtn on" data-act="savename">Save name</span><span class="pbtn" data-act="copy">Copy</span></div><div class="msgline" id="namemsg" style="padding:0 16px 8px"></div></div>
  <div class="sec">Share Transmit</div><div class="grp"><div class="pcardin"><div class="warn" style="margin-top:0">Know someone who needs Transmit? Send them the link. It works on Android, iPhone and computers.</div><span class="pb on" data-act="sharelink">Invite someone to Transmit</span></div></div>
  <div class="sec">Safety</div><div class="grp"><div class="pcardin"><button type="button" id="bled" class="bkcard bk-off" style="margin:0" data-act="bkopen"><i></i><span><b id="bktext">Backup</b><small id="bkdesc"></small></span><em>Open \u203A</em></button></div>
  ${switchRow("sync", "Keep my other devices in step", "Sends a private copy of what you send to your own account.", S.syncSelf !== false, "syncself")}
</div>
  <div class="sec">Quiet</div><div class="grp">${switchRow("bell", "Sound", "", S.sound, "snd")}<div class="row2 st"><span class="ic2">${svg("moon")}</span><span class="t">Do not disturb${dndOn() ? `<small>Quiet until ${new Date(S.dndUntil * 1e3).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })}. Pages still ring.</small>` : ""}</span></div>${segH("dnd", [[0, "Off"], [3600, "1 hour"], ["tomorrow", "Until tomorrow"]], dndOn() ? dndV : 0)}</div>
  <div class="sec">Look</div><div class="grp"><div class="skinrow">${SKINS.map(([v, l, ac2, bg]) => `<div class="${S.skin === v ? "on" : ""}" data-act="skin" data-v="${v}"><i style="background:linear-gradient(135deg,${bg} 55%,${ac2} 56%)"></i>${l}</div>`).join("")}</div>${switchRow("chip", "Live wallpaper", calmMotion ? "Off: your phone asks for less motion" : "Faint pulses of electricity along the background lines.", wallOn, "livewall")}<div class="row2 st"><span class="ic2">${svg("type")}</span><span class="t">Lettering</span></div>${segH("font", [["type", "Typewriter"], ["clean", "Clean"]], S.font === "clean" ? "clean" : "type")}<div class="row2 st"><span class="ic2">${svg("pen")}</span><span class="t">Text size</span></div>${segH("size", [["s", "Small"], ["m", "Medium"], ["l", "Large"]], S.size)}</div>
  <div class="sec">Privacy</div><div class="grp">${switchRow("eye", "Read receipts", "They see you read their message.", S.receipts !== false, "receipts")}${switchRow("pen", "Typing indicator", "They see when you are typing. When off, you do not see theirs either.", S.typing !== false, "typingset")}${WEB ? "" : `<div class="row2 st"><span class="t">Check for messages when this window is closed</span></div>${segH("sweep", [[0, "Off"], [1, "1 min"], [10, "10 min"], [30, "30 min"]], S.sweepMin)}`}</div>
  ${blocked.length ? `<div class="sec">Blocked people</div><div class="grp">${blocked.map((c) => `<div class="row2 st"><span class="t">${esc3(dn(c))}<small>${esc3(npubOf(c.pk).slice(0, 14))}\u2026</small></span><span class="pbtn" data-act="unblock" data-pk="${c.pk}">Unblock</span></div>`).join("")}</div>` : ""}
  <div class="sec">About</div><div class="grp"><div class="row2 st"><span class="t">Transmit ${esc3(VERSION)}<small>Updates itself when you open it.</small></span></div></div>
  <div class="sec">Account</div><div class="grp">${rowH("logout", `Log out of this ${AND ? "phone" : "device"}`, "Removes your account and chats from here. You can bring them back from a backup.", "\u203A", 'data-act="logoutask"')}${rowH("trash", "Delete my account\u2026", "Erases everything and turns alerts off.", "\u203A", 'data-act="deleteask"', "danger")}</div>
  <details id="advd" ${reveal || advOpen ? "open" : ""}><summary class="sec" style="cursor:pointer;list-style:none">Advanced \u203A</summary>
  ${WEB ? `<div class="grp"><div class="pcardin">${await alertsCard()}<div class="msgline" id="updmsg"></div></div></div>` : ""}
  <div class="grp" style="margin-top:14px"><div class="pcardin"><div class="sec" style="margin:0 0 8px">Connection</div>${RELAYS.map((u) => `<div class="rl ${st[u] ? "ok" : ""}" data-u="${u}"><i></i>${esc3(u.replace("wss://", ""))}</div>`).join("")}</div>${WEB ? `<div class="row2 st"><span class="ic2">${svg("down")}</span><span class="t">Update now<small>It already updates by itself. Use this only if something looks old.</small></span><span class="pbtn on" data-act="updapp">Update</span></div>` : ""}${WEB && deferredInstall ? rowH("phone", "Install Transmit on this device", "", "", 'data-act="installapp"') : ""}</div>
  <div class="grp" style="margin-top:14px">${reveal ? `<div class="pcardin"><div class="words">${eng.words.split(" ").map((w, i4) => `<span><i>${i4 + 1}</i>${esc3(w)}</span>`).join("")}</div><div class="warn">These 12 words are the account key. Anyone who has them can read your messages. Most people never need them: the backup file brings everything back.</div></div>` : rowH("key", "Show account key words", "Most people never need these.", "", 'data-act="reveal"')}</div></details>
  <div class="msgline" id="setmsg" style="margin-top:10px"></div>`, true);
    bkLed();
  }
  function panChatOpts(pk, msg = "") {
    const c = C.get(pk);
    if (!c) return closePan();
    if (c.group) return panGroup(pk, msg);
    const g = isGuide(c);
    const tile = (ic, label, act, on2) => `<div class="tile ${on2 ? "on" : ""}" data-act="${act}" data-pk="${c.pk}">${svg(ic)}${label}</div>`;
    pan(`${head(esc3(dn(c)))}${g ? '<p class="warn">This is the built-in help chat. It lives only on this device.</p>' : `<div class="grp"><div class="prof"><div class="pi"><input type="text" id="rn" value="${esc3(c.name || "")}" maxlength="24" placeholder="Rename" autocomplete="off"><div class="addr">${esc3(npubOf(c.pk))}</div></div></div><div class="row2 st"><span class="t"></span><span class="pbtn on" data-act="rename" data-pk="${c.pk}">Save name</span><span class="pbtn" data-act="copyaddr" data-pk="${c.pk}">Copy address</span></div></div>`}<div class="msgline" id="optmsg">${esc3(msg)}</div>
  <div class="sec">This chat</div><div class="tiles">${tile("pin", c.pin ? "Unpin" : "Pin", "optpin", c.pin)}${tile("mute", c.muted ? "Unmute" : "Mute", "optmute", c.muted)}${tile("arch", c.archived ? "Unarchive" : "Archive", "optarch", c.archived)}${tile("unread", "Unread", "optunread")}</div>
  <div class="grp">${rowH("trash", "Delete chat\u2026", "", "", `data-act="delask" data-pk="${c.pk}"`, "danger")}${g ? "" : rowH("block", "Block\u2026", "", "", `data-act="blockask" data-pk="${c.pk}"`, "danger")}</div>`, true);
  }
  var gAdmin = (c) => !c.removed && (c.admins || []).includes(eng.pk);
  function panGroup(pk, msg = "") {
    const c = C.get(pk);
    if (!c) return closePan();
    const adm = gAdmin(c), tile = (ic, label, act, on2) => `<div class="tile ${on2 ? "on" : ""}" data-act="${act}" data-pk="${pk}">${svg(ic)}${label}</div>`;
    const mem = c.members.map((x) => `<div class="row2 st"><span class="t">${esc3(personName(c, x))}${(c.admins || []).includes(x) ? "<small>Admin</small>" : ""}</span>${adm && x !== eng.pk ? `<span class="pbtn" data-act="grm" data-pk="${pk}" data-m="${x}">Remove</span>` : ""}</div>`).join("");
    pan(`${head(esc3(dn(c)))}${adm ? `<div class="grp"><div class="prof"><div class="pi"><input type="text" id="rn" value="${esc3(c.name)}" maxlength="40" placeholder="Group name" autocomplete="off"></div></div><div class="row2 st"><span class="t"></span><span class="pbtn on" data-act="grename" data-pk="${pk}">Save name</span></div></div>` : '<p class="warn">Only the admin can rename the group or add people.</p>'}<div class="msgline" id="optmsg">${esc3(msg)}</div>
  <div class="sec">This chat</div><div class="tiles" style="grid-template-columns:repeat(3,1fr)">${tile("pin", c.pin ? "Unpin" : "Pin", "optpin", c.pin)}${tile("mute", c.muted ? "Unmute" : "Mute", "optmute", c.muted)}${tile("arch", c.archived ? "Unarchive" : "Archive", "optarch", c.archived)}</div>
  <div class="sec">${c.members.length} people</div><div class="grp">${mem}${adm ? rowH("link", "Add people", "", "", `data-act="gadd" data-pk="${pk}"`) : ""}</div>
  <div class="grp" style="margin-top:14px">${rowH("trash", c.removed ? "Delete group\u2026" : "Leave group\u2026", "", "", `data-act="gleaveask" data-pk="${pk}"`, "danger")}</div>`, true);
  }
  function panNewGroup(sel0 = [], name = "", err = "") {
    const list = known().filter((c) => !isGuide(c) && !c.group).sort((a, b) => dn(a).localeCompare(dn(b)));
    pan(`${head("New group")}${addSeg("group")}
  <label>Group name</label><input type="text" id="gname" maxlength="40" placeholder="e.g. Help desk" autocomplete="off" value="${esc3(name)}">
  <label>Choose people (up to 11)</label>${list.map((c) => `<label class="rl" style="cursor:pointer;gap:10px"><input type="checkbox" class="gpick" value="${c.pk}" ${sel0.includes(c.pk) ? "checked" : ""}>${esc3(dn(c))}</label>`).join("") || '<div class="warn">Add a person first, then you can make a group.</div>'}
  <div class="msgline bad" id="gerr">${esc3(err)}</div><span class="pb on" data-act="gcreate">Create group</span><span class="pb g" data-act="closepan">Cancel</span>`, true);
  }
  function panGroupAdd(pk) {
    const c = C.get(pk), list = known().filter((x) => !isGuide(x) && !x.group && !c.members.includes(x.pk));
    pan(`<h3>Add people</h3>${list.map((x) => `<label class="rl" style="cursor:pointer;gap:10px"><input type="checkbox" class="gpick" value="${x.pk}">${esc3(dn(x))}</label>`).join("") || '<div class="warn">Everyone you know is already in this group.</div>'}<div class="msgline bad" id="gerr"></div><span class="pb on" data-act="gaddgo" data-pk="${pk}">Add</span><span class="pb g" data-act="chatopts" data-pk="${pk}">Back</span>`);
  }
  async function gSay(c, text) {
    const r = await eng.send(c.pk, { text, sys: true });
    (M2.get(c.pk) || M2.set(c.pk, []).get(c.pk)).push(r.m);
    c.ts = r.m.t;
    c.read = r.m.t;
    await contactPut(c);
  }
  async function createGroup() {
    const name = $("#gname").value.trim(), picks = [...document.querySelectorAll(".gpick:checked")].map((x) => x.value);
    if (!name) {
      $("#gerr").textContent = "Give the group a name.";
      return;
    }
    if (!picks.length) {
      $("#gerr").textContent = "Choose at least one person.";
      return;
    }
    if (picks.length > 11) {
      $("#gerr").textContent = "A group can have up to 12 people including you.";
      return;
    }
    const gid = [...crypto.getRandomValues(new Uint8Array(8))].map((b) => b.toString(16).padStart(2, "0")).join("");
    const c = { pk: "g:" + gid, group: true, gid, name, members: [eng.pk, ...picks], admins: [eng.pk], creator: eng.pk, v: 1, status: "known", pin: false, ts: now3(), read: now3(), names: {} };
    C.set(c.pk, c);
    await contactPut(c);
    await gSay(c, `${myName || "Someone"} created the group "${name}"`);
    closePan();
    all();
    open(c.pk);
  }
  async function groupChange(c, members, text) {
    const old = c.members;
    c.members = members;
    c.admins = c.admins.filter((x) => members.includes(x));
    c.v = (c.v || 1) + 1;
    await contactPut(c);
    await eng.control(c.pk, "gmeta", { to: [.../* @__PURE__ */ new Set([...old, ...members])], union: [...old] });
    if (text) await gSay(c, text);
  }
  async function leaveGroup(pk) {
    const c = C.get(pk);
    if (!c) return;
    if (!c.removed) await eng.control(pk, "gleave");
    await removeChat(pk, false);
  }
  function panConfirm(kind, pk) {
    const c = C.get(pk);
    if (!c) return closePan();
    const del = kind === "del";
    pan(`<h3>${del ? "Delete this chat?" : "Block " + esc3(dn(c)) + "?"}</h3><p class="warn" style="color:var(--tx)">${del ? `All messages with ${esc3(dn(c))} are removed from this device. This cannot be undone. Backup files you already saved keep their own copy. If they write to you again, they appear as a new person.` : `${esc3(dn(c))} is removed and can no longer reach you. Their messages are ignored. You can undo this later in Settings, under Blocked people.`}</p><span class="pb on" style="background:var(--bad);border-color:var(--bad);color:#fff" data-act="${del ? "delgo" : "blockgo"}" data-pk="${pk}">${del ? "Delete chat" : "Block"}</span><span class="pb g" data-act="chatopts" data-pk="${pk}">Cancel</span>`);
  }
  async function removeChat(pk, block) {
    const c = C.get(pk);
    if (!c) return;
    const tomb = await metaGet("tomb") || {};
    tomb[pk] = now3();
    await metaSet("tomb", tomb);
    await msgsDelFor(pk);
    M2.delete(pk);
    delete drafts[pk];
    delete dv[pk];
    if (block) {
      c.status = "blocked";
      await contactPut(c);
      eng.syncState(c);
    } else {
      await contactDel(pk);
      C.delete(pk);
    }
    if (sel === pk) sel = null;
    closePan();
    all();
  }
  function panNudge() {
    pan(`${head("You're all set")}<label>Your name (people you chat with will see it)</label><input type="text" id="myname" maxlength="40" value="${esc3(myName)}" placeholder="e.g. Alex" autocomplete="off"><span class="pb on" data-act="savename">Save name</span><div class="msgline" id="namemsg"></div><p class="warn" style="color:var(--tx)">Everything you do is saved on this device by itself. ${AND && AND.saveBackup ? "Your chats are backed up automatically: Transmit saves a copy into your Downloads folder every day. About once a week it will ask you to send a copy to your email or Drive." : AND ? "One more step keeps it safe: save a backup file. Keep it somewhere private (the Downloads folder is fine)." : "One more step keeps it safe: choose a backup folder. Transmit then saves into it automatically."}</p>${AND && AND.saveBackup ? '<span class="pb on" data-act="closepan">Got it</span>' : AND ? '<span class="pb on" data-act="bksave">Save a backup file</span><span class="pb g" data-act="closepan">Later</span>' : '<span class="pb on" data-act="nudgego">Choose backup folder</span><span class="pb g" data-act="closepan">Later</span>'}<div class="warn">${AND && AND.saveBackup ? "The backup files stay in your Downloads folder, even if you remove the app. On a new phone, tap Restore from a backup on the first screen." : `Without a backup, removing ${AND ? "the app" : "the extension"} erases the account for good. The Backup button at the top turns green once you are backed up.`}</div>`, true);
  }
  async function panBackup() {
    const hasPw = !!await metaGet("bkpw");
    pan(`<h3>Backup &amp; restore</h3>${bkText()}${AND && AND.shareFile ? '<span class="pb on" data-act="bksend">Send a copy to\u2026</span><span class="pb" data-act="bksave">Save a backup file now</span>' : '<span class="pb on" data-act="bksave">Save a backup file</span>' + (navigator.canShare ? '<span class="pb" data-act="bkshare">Send backup to\u2026</span>' : "")}<span class="pb g" data-act="bkrestore">Restore from a file</span><span class="pb g" data-act="bkcheck">Check a backup file</span>
  ${AND ? "" : `  <label>Automatic backup</label><div class="bkst ${bkDir ? bkFolder === "ok" ? "g" : "a" : "a"}"><b>${bkDir ? bkFolder === "ok" ? "ON" : "NEEDS YOUR OK" : "OFF"}</b>${bkDir ? "Folder: " + esc3(bkDir.name) : "Pick a folder once. Transmit then saves into it by itself and keeps the last 7 days."}</div>
  <span class="pb" data-act="bkfolder">${bkDir ? "Change folder" : "Set up automatic backup"}</span>${bkFolder === "lapsed" ? '<span class="pb on" data-act="bkreenable">Continue (the browser needs your OK)</span>' : ""}`}
  <label>Lock</label>${hasPw ? '<div class="bkst g"><b>BACKUP FILES ARE LOCKED WITH YOUR PIN</b>Restoring will ask for it.</div><span class="pb g" data-act="bkpwoff">Remove PIN</span>' : '<div class="bkst a"><b>BACKUP FILES ARE NOT LOCKED</b>Restore is one tap. Anyone who finds a backup file can open your account and messages, so keep the files somewhere private. A PIN adds a light lock.</div><span class="pb" data-act="bkpwset">Lock with a PIN</span>'}
  <br><span class="pb g" data-act="closepan">Close</span>`);
  }
  async function saveSettings() {
    await setSettings(S);
    setSound(S.sound);
    applySize();
    applySkin();
    applyWall();
    try {
      chrome.runtime.sendMessage({ type: "sweepcfg" });
    } catch (e) {
    }
  }
  var wall = null;
  var calmMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  function applyWall() {
    const want = S.liveWall !== false && !calmMotion;
    if (want && !wall) wall = startWallpaper($("#app"));
    else if (!want && wall) {
      wall.stop();
      wall = null;
    }
  }
  var applySkin = () => {
    if (S.skin === "midnight") S.skin = "sonar";
    document.body.dataset.skin = SKINS.some(([v]) => v === S.skin) ? S.skin : "sonar";
    document.body.dataset.font = S.font === "clean" ? "clean" : "type";
  };
  var applySize = () => {
    document.body.classList.remove("sz-s", "sz-m", "sz-l");
    document.body.classList.add("sz-" + S.size);
  };
  var bkDir = null;
  var bkStat = null;
  var bkFolder = "none";
  var bkBusy = false;
  var bkFp = null;
  async function bkLoad() {
    bkDir = await metaGet("bkdir") || null;
    bkStat = await metaGet("bkstat") || null;
    bkFp = await metaGet("bkfp");
    bkFolder = AND && AND.saveBackup ? "ok" : await folderState(bkDir);
    bkLed();
  }
  function bkLed() {
    const st = ledState(bkStat, bkFolder);
    let cls = { g: "ok", a: "tap", r: "err" }[st.c], text = { ok: "Backup saved", tap: "Back up now", err: "Backup problem" }[cls], tip = st.t;
    if (!bkStat?.at) {
      if (![...C.values()].some((c) => c.pk !== GUIDE_PK)) {
        cls = "off";
        text = "Backup";
        tip = "Nothing to back up yet";
      } else {
        cls = "tap";
        text = "Back up now";
        tip = "Not backed up yet";
      }
    } else if (bkFolder === "lapsed") {
      cls = "tap";
      text = "Backup needs OK";
    }
    if (bkStat?.err) {
      cls = "err";
      text = "Backup problem";
    }
    for (const e of document.querySelectorAll("#set,.tabbar [data-tb=settings]")) {
      e.dataset.bk = cls;
      e.title = e.id === "set" ? "Settings \xB7 " + text : "";
    }
    const el = $("#bled");
    if (el) {
      el.className = "bkcard bk-" + cls;
      el.title = tip;
      el.dataset.state = cls;
      const t = $("#bktext");
      if (t) t.textContent = text;
      const d = $("#bkdesc");
      if (d) d.textContent = tip;
    }
  }
  var bkAnd = () => !!(AND && AND.saveBackup);
  async function bkRunAnd() {
    if (bkBusy || !eng.words) return false;
    bkBusy = true;
    try {
      const { bytes, counts } = await makeBackup({ password: await metaGet("bkpw") }), name = fileName(/* @__PURE__ */ new Date(), acctTag(eng.npub));
      const r = String(AND.saveBackup(name, b643(bytes), 7));
      if (r !== "ok") throw new Error(r.replace(/^error: /, ""));
      bkStat = { at: now3(), dir: "Downloads", name, counts };
      await metaSet("bkstat", bkStat);
      bkFp = await fingerprint();
      await metaSet("bkfp", bkFp);
      bkFolder = "ok";
      if (!S.bkFirst) {
        S.bkFirst = Date.now();
        await saveSettings();
      }
      return true;
    } catch (e) {
      bkStat = { ...bkStat || {}, err: String(e.message || e) };
      return false;
    } finally {
      bkBusy = false;
      bkLed();
      renderList();
    }
  }
  var bkRemind = () => !!(AND && AND.shareFile && bkStat?.at && !bkStat.err && Date.now() - (S.bkAsk || S.bkFirst || Date.now()) > 7 * 864e5);
  async function bkSend() {
    const { bytes } = await makeBackup({ password: await metaGet("bkpw") }), name = fileName(/* @__PURE__ */ new Date(), acctTag(eng.npub));
    AND.shareFile(name, "application/json", b643(bytes));
    S.bkAsk = Date.now();
    await saveSettings();
    renderList();
  }
  async function bkRun() {
    if (bkAnd()) return bkRunAnd();
    if (!bkDir || bkBusy || !eng.words) return false;
    if (await folderState(bkDir) !== "ok") {
      bkFolder = "lapsed";
      bkLed();
      return false;
    }
    bkBusy = true;
    try {
      const r = await writeToFolder(bkDir, await metaGet("bkpw"));
      bkStat = { at: now3(), dir: bkDir.name, name: r.name, counts: r.counts };
      await metaSet("bkstat", bkStat);
      bkFp = await fingerprint();
      await metaSet("bkfp", bkFp);
      bkFolder = "ok";
      return true;
    } catch (e) {
      bkStat = { ...bkStat || {}, err: String(e.message || e) };
      return false;
    } finally {
      bkBusy = false;
      bkLed();
    }
  }
  async function bkTick() {
    if (bkAnd()) {
      if (!bkBusy && eng.words && await fingerprint() !== bkFp && now3() - (bkStat?.at || 0) >= 300) bkRunAnd();
      return;
    }
    if (!bkDir || bkBusy) return;
    bkFolder = await folderState(bkDir);
    bkLed();
    if (bkFolder !== "ok") return;
    if (await fingerprint() !== bkFp && now3() - (bkStat?.at || 0) >= 300) bkRun();
  }
  setInterval(bkTick, 6e4);
  setTimeout(bkTick, 8e3);
  function bkText() {
    const st = ledState(bkStat, bkFolder), c = bkStat?.counts;
    return `<div class="bkst ${st.c}"><b>${esc3(bkStat?.at ? st.t : "NOT BACKED UP YET")}</b>${bkAnd() ? "Saved every day in your Downloads folder. The last 7 are kept." : bkDir ? `Folder: ${esc3(bkDir.name)}${bkFolder === "lapsed" ? " (needs permission)" : ""}` : "No automatic backup folder yet"}${c ? `<br>${c.contacts} chats \xB7 ${c.msgs} messages${c.pics !== void 0 ? ` \xB7 ${c.pics} pictures \xB7 ${c.voice} voice memos \xB7 ${c.files} files` : ""}` : ""}${bkStat?.err ? `<br><span class="bad">Problem: ${esc3(bkStat.err)}</span>` : ""}</div>`;
  }
  async function bkSaveFile() {
    const { bytes, counts } = await makeBackup({ password: await metaGet("bkpw") }), name = fileName(/* @__PURE__ */ new Date(), acctTag(eng.npub));
    download(bytes, name);
    bkStat = { ...bkStat || {}, at: now3(), name, counts, err: void 0, manual: true };
    await metaSet("bkstat", bkStat);
    bkLed();
  }
  async function bkChooseFolder() {
    try {
      const h = await showDirectoryPicker({ id: "transmit-backup", mode: "readwrite", startIn: "documents" });
      bkDir = h;
      await metaSet("bkdir", h);
      bkFolder = "ok";
      await bkRun();
    } catch (e) {
      if (e.name !== "AbortError") bkStat = { ...bkStat || {}, err: "Could not use that folder: " + e.message };
    }
  }
  async function bkReenable() {
    try {
      if (await bkDir.requestPermission({ mode: "readwrite" }) === "granted") {
        bkFolder = "ok";
        await bkRun();
      }
    } catch (e) {
    }
  }
  function onb(step) {
    const el = $("#onb");
    el.classList.add("on");
    onb.step = step;
    if (step === "welcome" || step === "installed") {
      const must = step === "installed" || !onb.force && (installNeeded() || onb.must), head2 = `<div class="mark"><img src="icons/icon192.png?v=${BUILD}" alt=""></div><h2>TRANSMIT</h2>`;
      if (must) onb.must = true;
      if (step === "installed") el.innerHTML = `<div class="box2 wl">${head2}<p class="tag2">Transmit is installed.</p><div class="grp">${rowH("phone", "Open it from your " + (isIOS() ? "Home Screen" : "apps") + " icon", "Close this browser tab. Continue in the Transmit app. It keeps your place.", "", "", "st")}</div></div>`;
      else el.innerHTML = `<div class="box2 wl">${head2}<p class="tag2">Private messages. No account. No server of ours.</p><div class="grp">${rowH("lock", "Locked end to end", "Only you and the person you write to can read it", "", "", "st")}${rowH("dev", "Lives on your devices", "Phone and computer stay in step through your backup", "", "", "st")}${rowH("qr", "Join with a scan", "Coworkers scan your code and you are connected", "", "", "st")}</div>${must ? `<div class="grp" style="margin:-10px 0 22px">${rowH("down", "Step 1: install Transmit", "It must be installed to alert you and to stay signed in. It takes one tap.", "", "", "st")}</div><div class="wlb"><span class="pb on" data-act="onbinst">${deferredInstall ? "Install Transmit" : "Show me how"}</span></div>` : `<div class="wlb"><span class="pb on" data-act="onbnew">Create my address</span><span class="pb g" data-act="onbrbk">Restore from a backup</span></div>`}</div>`;
    }
    if (step === "howinst") el.innerHTML = `<div class="box2 wl"><div class="mark"><img src="icons/icon192.png?v=${BUILD}" alt=""></div><h2>INSTALL</h2><p class="tag2">One time only. Then open Transmit from its icon.</p><div class="grp">${isIOS() ? rowH("share", "1. Tap the Share button", "The square with an arrow, at the bottom of Safari", "", "", "st") + rowH("down", '2. Tap "Add to Home Screen"', "Scroll down the list to find it", "", "", "st") : rowH("down", "1. Open the browser menu", "The three dots at the top right, or the install icon in the address bar", "", "", "st") + rowH("down", '2. Tap "Install app"', 'Sometimes called "Add to Home screen"', "", "", "st")}${rowH("phone", isIOS() ? "3. Open Transmit from the new icon" : "3. Open Transmit from its new icon", "Use that icon from now on", "", "", "st")}</div><div class="wlb"><span class="pb g" data-act="onbback">Back</span></div><p class="warn" style="text-align:center;font-size:12.5px">Installing does not work on this device? <span style="color:var(--ac);cursor:pointer;text-decoration:underline" data-act="onbforce">Continue in the browser</span> (you will miss alerts).</p></div>`;
    if (step === "rbk") el.innerHTML = `<div class="box2"><h2>RESTORE</h2><p>${window.showDirectoryPicker ? "Click the folder where your backups are saved. Transmit finds the newest backup by itself and brings everything back." : "Pick your backup file below."}</p>${window.showDirectoryPicker ? '<span class="pb on" data-act="pickfolder">Choose my backup folder</span><div id="found"></div>' : ""}<div id="rprev"></div><details style="margin-top:12px" ${window.showDirectoryPicker ? "" : "open"}><summary style="color:var(--mu);cursor:pointer;font-size:13px">Or pick a single backup file</summary><div id="drop" class="drop">Drop the backup file here</div><input type="file" id="bkf" style="color:var(--tx);margin:8px 0"></details><div id="rsec" style="display:none"><div class="msgline" id="rsecl" style="color:var(--al)"></div><input type="password" id="rw" placeholder="PIN" style="width:100%;background:var(--bg);border:1px solid var(--bd2);color:var(--tx);border-radius:10px;padding:9px 12px;margin-top:4px"><br><span class="pb on" data-act="onbrbkgo">Restore</span></div><div class="msgline bad" id="rerr"></div><span class="pb g" data-act="onbback">Back</span></div>`;
  }
  async function activated() {
    $("#onb").classList.remove("on");
    await loadData();
    await eng.start();
    andSync();
    wire();
    await ensureGuide();
    all();
  }
  async function finishRestore(bytes, secret) {
    const err = $("#rerr");
    err.style.color = "var(--ok)";
    err.textContent = "Restoring\u2026";
    try {
      const kind = peek(bytes), snap = await readBackup(bytes, secret);
      await restoreFresh(snap);
      if (kind === "password") await metaSet("bkpw", secret);
      if (onb.dir && onb.pick) {
        await metaSet("bkdir", onb.dir);
        await metaSet("bkstat", { at: Math.floor(onb.pick.at / 1e3), dir: onb.dir.name, name: onb.pick.name, counts: { contacts: snap.contacts.length, msgs: snap.msgs.length } });
      }
      await eng.load();
      await gmLoad();
      S = await getSettings();
      setSound(S.sound);
      applySize();
      applySkin();
      applyWall();
      myName = (await metaGet("profile") || {}).name || "";
      await activated();
      await bkLoad();
      openPendingInvite();
      const pc = snap.msgs.filter((m) => m.kind === "img" && m.data).length, vc = snap.msgs.filter((m) => m.kind === "voice" && m.audio).length, fc = snap.msgs.filter((m) => m.kind === "file" && m.data).length;
      pan(`<h3>Restored</h3><div class="bkst g"><b>EVERYTHING IS BACK</b>${snap.contacts.length} chats \xB7 ${snap.msgs.length} messages<br>${pc} pictures \xB7 ${vc} voice memos \xB7 ${fc} files<br>${myName ? "Your name: " + esc3(myName) + "<br>" : ""}Settings and look restored</div><br><span class="pb g" data-act="closepan">Close</span>`);
    } catch (e) {
      err.style.color = "";
      err.textContent = e.message;
    }
  }
  async function previewRestore(bytes, secret) {
    const err = $("#rerr"), box = $("#rprev");
    if (!box) return;
    try {
      const snap = await readBackup(bytes, secret);
      onb.bytes = bytes;
      onb.secret = secret;
      const cnt = (k, f) => snap.msgs.filter((m) => m.kind === k && m[f]).length, when = new Date((snap.at || 0) * 1e3).toLocaleString([], { dateStyle: "medium", timeStyle: "short" });
      const name = snap.profile && snap.profile.name || "no name saved", addr = snap.acct ? snap.acct.slice(0, 16) + "\u2026" : onb.pick && onb.pick.acct ? "npub1" + onb.pick.acct + "\u2026" : "not recorded (older file)";
      err.textContent = "";
      err.style.color = "";
      box.innerHTML = `<div class="bkst g" style="margin-top:12px"><b>THIS BACKUP IS FOR: ${esc3(name.toUpperCase())}</b>Address ${esc3(addr)}<br>Saved ${esc3(when)}<br>${snap.contacts.length} chats \xB7 ${snap.msgs.length} messages<br>${cnt("img", "data")} pictures \xB7 ${cnt("voice", "audio")} voice memos \xB7 ${cnt("file", "data")} files${snap.check ? "<br>Checksum verified" : ""}</div><p class="warn" style="color:var(--tx)">After restoring, this device becomes that account.</p><span class="pb on" data-act="rgo">Restore this</span><span class="pb g" data-act="rcancel">Choose a different one</span>`;
    } catch (e) {
      err.style.color = "";
      err.textContent = e.message;
    }
  }
  async function handleRestoreFile(f) {
    const err = $("#rerr");
    if (!f || !err) return;
    err.textContent = "";
    err.style.color = "";
    const bytes = new Uint8Array(await f.arrayBuffer()), kind = peek(bytes);
    onb.bytes = bytes;
    onb.pick = null;
    if (!kind) {
      err.textContent = `That file is not a Transmit backup (${f.name}, ${Math.max(1, Math.round(f.size / 1024))} KB). Look for transmit-backup-\u2026 in Downloads or in your backup folder.`;
      return;
    }
    if (kind === "unsupported") {
      err.textContent = "This backup was made by an early test version and can no longer be opened. Make a new backup from the current version.";
      return;
    }
    if (kind === "plain") return previewRestore(bytes, "");
    $("#rsec").style.display = "block";
    $("#rsecl").textContent = "This backup has a PIN. Type it.";
    $("#rw").type = "password";
    $("#rw").setAttribute("inputmode", "numeric");
    $("#rw").focus();
  }
  document.addEventListener("change", (e) => {
    if (e.target.id === "bkf") handleRestoreFile(e.target.files[0]);
  });
  var hasFiles = (e) => e.dataTransfer && [...e.dataTransfer.types || []].includes("Files");
  document.addEventListener("dragover", (e) => {
    if (!$("#drop") && sel && hasFiles(e)) e.preventDefault();
    if ($("#drop")) {
      e.preventDefault();
      $("#drop").classList.add("over");
    }
  });
  document.addEventListener("dragleave", () => {
    $("#drop")?.classList.remove("over");
  });
  document.addEventListener("drop", (e) => {
    if (!$("#drop") && hasFiles(e)) {
      e.preventDefault();
      if (sel && e.dataTransfer.files[0]) attach(e.dataTransfer.files[0]);
      return;
    }
    if ($("#drop")) {
      e.preventDefault();
      $("#drop").classList.remove("over");
      handleRestoreFile(e.dataTransfer.files[0]);
    }
  });
  async function loadData() {
    C = new Map((await contactsAll()).map((c) => [c.pk, c]));
    M2 = /* @__PURE__ */ new Map();
    for (const m of await msgsAll()) (M2.get(m.pk) || M2.set(m.pk, []).get(m.pk)).push(m);
    for (const a of M2.values()) a.sort((x, y) => x.t - y.t);
  }
  var wired = false;
  function wire() {
    if (wired) return;
    wired = true;
    eng.addEventListener("msg", (e) => {
      const { msg, contact } = e.detail;
      C.set(contact.pk, contact);
      putMsg(msg);
      if (contact.status === "unknown") {
        if (!dndOn()) {
          receive();
          attention();
          webNotify("A new person wants to chat", "req");
        }
        all();
        return;
      }
      const viewing = sel === contact.pk && document.hasFocus(), qt = quiet(contact.pk);
      if (contact.archived && !contact.muted) {
        contact.archived = false;
        contactPut(contact);
      }
      if (viewing) {
        contact.read = msg.t;
        contactPut(contact);
        if (msg.kind === "text") fresh = msg.id;
      }
      queueReceipt(contact.pk, "delivered", msg.id);
      if (viewing) queueReceipt(contact.pk, "read", msg.id);
      if (msg.kind === "page") {
        if (!contact.muted) {
          page();
          banner(contact);
          attention();
        }
      } else if (!qt) {
        receive();
        if (!viewing) attention();
      }
      if (msg.kind === "page" ? !contact.muted : !qt) webNotify(msg.kind === "page" ? "Page from " + dn(contact) : "New message from " + dn(contact), contact.pk);
      delete typingAt[contact.pk];
      all();
    });
    eng.addEventListener("selfmsg", (e) => {
      const { msg, contact } = e.detail;
      C.set(contact.pk, contact);
      putMsg(msg);
      all();
    });
    eng.addEventListener("progress", (e) => {
      const { id, prog, n } = e.detail, el = document.querySelector(`[data-mid="${CSS.escape(id)}"] .wait`);
      if (el) el.textContent = `Sending ${prog}/${n}\u2026`;
    });
    eng.addEventListener("typing", (e) => {
      const pk = e.detail.pk;
      typingAt[pk] = Date.now();
      if (sel === pk) renderChat();
      renderList();
      setTimeout(() => {
        if (!isTyping(pk)) {
          if (sel === pk) renderChat();
          renderList();
        }
      }, 6300);
    });
    eng.addEventListener("codeused", async (e) => {
      codeUsedInfo = { pk: e.detail.pk, at: Date.now() };
      const c = await contactGet(e.detail.pk);
      if (c) C.set(c.pk, c);
      const b = $("#updone");
      if (b && c) {
        b.textContent = e.detail.team ? "\u2713 " + dn(c) + " wants to join your team. Open + > Team to approve." : "\u2713 " + dn(c) + " used your code. You are connected.";
        b.hidden = false;
        setTimeout(() => {
          b.hidden = true;
        }, 7e3);
      }
      bell();
      all();
      if ($("#pan").classList.contains("on") && $("#codeshow, [data-act=codemake]")) panShare();
    });
    eng.addEventListener("update", async (e) => {
      const { pk, id, ids } = e.detail, arr = M2.get(pk);
      {
        const cc = await contactGet(pk);
        if (cc) {
          C.set(pk, cc);
          if (cc.status === "blocked") M2.delete(pk);
        } else {
          C.delete(pk);
          M2.delete(pk);
          if (sel === pk) sel = null;
        }
      }
      if (arr) for (const mid of (ids || [id]).filter(Boolean)) {
        const f = await msgGet(mid);
        const i4 = arr.findIndex((m) => m.id === mid);
        if (f && i4 >= 0) arr[i4] = f;
      }
      if (sel === pk) {
        renderChat();
        syncComposer();
      }
      renderList();
      badge();
    });
    setInterval(leds, 3e3);
    leds();
  }
  function banner(c) {
    const b = $("#pgbn");
    b.innerHTML = `${ICO.bell.replace("<svg", '<svg style="vertical-align:-3px;margin-right:6px"')}${esc3(dn(c))} is paging you`;
    b.dataset.pk = c.pk;
    b.classList.add("on");
    clearTimeout(banner.t);
    banner.t = setTimeout(() => b.classList.remove("on"), 8e3);
  }
  function attention() {
    try {
      chrome.windows.getCurrent((w) => chrome.windows.update(w.id, { drawAttention: true }));
    } catch (e) {
    }
  }
  function nextMorning() {
    const d = /* @__PURE__ */ new Date();
    d.setDate(d.getDate() + 1);
    d.setHours(8, 0, 0, 0);
    return Math.floor(d.getTime() / 1e3);
  }
  function dndChip() {
    const b = $("#dnd");
    b.hidden = !dndOn();
    if (dndOn()) b.textContent = "Do not disturb until " + new Date(S.dndUntil * 1e3).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
  }
  function leds() {
    dndChip();
    const st = eng.relayStatus(), n = Object.values(st).filter(Boolean).length, el = $("#conn");
    const wait = !n && Date.now() - bootAt < 12e3;
    el.className = "conn " + (n ? "ok" : wait ? "warn" : "bad");
    $("#connt").textContent = n ? "Connected" : wait ? "Connecting\u2026" : "Offline";
    el.title = n ? `${n} of ${RELAYS.length} relay servers connected` : "No relay server connected";
    for (const d of document.querySelectorAll("#pan .rl[data-u]")) d.classList.toggle("ok", !!st[d.dataset.u]);
    if (!document.hidden && eng.pk && n < RELAYS.length && Date.now() - bootAt > 12e3 && Date.now() - lastRevive > 15e3) {
      lastRevive = Date.now();
      eng.revive().catch(() => {
      });
    }
  }
  var lastRevive = 0;
  async function rememberWindow() {
    try {
      chrome.windows.getCurrent(async (w) => {
        const win = await metaGet("win") || {}, cur2 = { left: w.left, top: w.top, width: w.width, height: w.height }, old = win.full || {};
        if (Object.keys(cur2).some((k) => cur2[k] !== old[k])) {
          win.full = cur2;
          win.mode = "full";
          await metaSet("win", win);
        }
      });
    } catch (e) {
    }
  }
  setInterval(rememberWindow, 4e3);
  document.addEventListener("click", async (e) => {
    unlock();
    if (e.target.id === "pan") return closePan();
    const tb = e.target.closest("[data-tb]");
    if (tb) {
      const k = tb.dataset.tb;
      if (k === "chats") {
        tab = "all";
        return goHome();
      }
      if (k === "unread") {
        tab = "un";
        return goHome();
      }
      if (k === "groups") {
        tab = "grp";
        return goHome();
      }
      if (k === "talk") {
        tab = "talk";
        return goHome();
      }
      if (k === "add") return panAdd("menu");
      if (k === "settings") return panSet();
    }
    const tabEl = e.target.closest(".tab[data-t]");
    if (tabEl) {
      tab = tabEl.dataset.t;
      return renderList();
    }
    const bub = e.target.closest(".m");
    document.querySelectorAll(".m.act").forEach((x) => {
      if (x !== bub) x.classList.remove("act");
    });
    if (bub && !e.target.closest("[data-act],a,button")) bub.classList.toggle("act");
    if (e.target.closest("#att")) {
      if (sel && !$("#att").disabled) return panPlus();
      return error();
    }
    if (e.target.closest("#emo")) {
      if (sel) return panEmoji();
      return error();
    }
    const t = e.target.closest("[data-act],.row,#go,#add,#set,#bled,#pgbn");
    if (!t) return;
    const a = t.dataset.act, id = t.id;
    if (a === "gq") return guideAsk(t.dataset.q);
    if (a === "home") return goHome();
    if (a === "open") return open(t.dataset.pk);
    if (a === "qreply") return quickReply(t.dataset.pk);
    if (a === "addtab") return panAdd(t.dataset.v);
    if (a === "addmenu") return panMenu();
    if (a === "codeshow") return panShare();
    if (a === "codeenter") return panEnter();
    if (a === "codemake") {
      codeUsedInfo = null;
      t.textContent = "Making\u2026";
      try {
        await eng.makeCode();
      } catch (e2) {
        return panShare(e2.message || "Could not make a code.");
      }
      return panShare();
    }
    if (a === "codecopy") {
      const k = (await eng.codes()).filter((x) => !x.team).sort((x, y) => y.at - x.at)[0];
      if (!k) return;
      const was = t.textContent;
      try {
        await navigator.clipboard.writeText(fmtCode(k.code));
        t.textContent = "Copied";
        setTimeout(() => {
          t.textContent = was;
        }, 1200);
      } catch (err) {
        t.textContent = was;
      }
      return;
    }
    if (a === "codeshare") {
      const k = (await eng.codes()).filter((x) => !x.team).sort((x, y) => y.at - x.at)[0];
      if (!k) return;
      const msg = `Add me on Transmit (by Dumb Donkey). My code: ${fmtCode(k.code)} (good for 24 hours).
Get the app: ${SHARE_URL}
Then tap + and choose Enter a code.`;
      try {
        if (navigator.share) await navigator.share({ text: msg });
        else {
          await navigator.clipboard.writeText(msg);
          t.textContent = "Message copied";
        }
      } catch (err) {
      }
      return;
    }
    if (a === "sharelink") {
      const msg = `Get Transmit (by Dumb Donkey), private messages with no account: ${SHARE_URL}`;
      try {
        if (navigator.share) await navigator.share({ text: msg });
        else {
          await navigator.clipboard.writeText(msg);
          t.textContent = "Message copied";
        }
      } catch (err) {
      }
      return;
    }
    if (a === "logoutask") return panLogout();
    if (a === "deleteask") return panDelete();
    if (a === "outbk") {
      t.textContent = "Saving\u2026";
      try {
        await bkSaveFile();
      } catch (err) {
      }
      t.textContent = "Backup saved";
      return;
    }
    if (a === "outchk") {
      outOK = !outOK;
      $("#outbox").classList.toggle("on", outOK);
      $("#outbox").textContent = outOK ? "\u2713" : "";
      $("#outgo").classList.toggle("off", !outOK);
      return;
    }
    if (a === "outgo") {
      if (!outOK) return;
      return wipeDevice(false);
    }
    if (a === "acctgo") {
      if ($("#delconf").value.trim() !== "DELETE") return;
      return wipeDevice(true);
    }
    if (a === "teamopen") return panTeam();
    if (a === "teamrefresh") return panTeam("Refreshed.");
    if (a === "teamcreate") {
      const n = ($("#tname")?.value || "").trim();
      await eng.teamCreate(n);
      return panTeam();
    }
    if (a === "teammake") {
      const tm = await eng.team();
      if (!tm || !tm.owner) return;
      t.textContent = "Making\u2026";
      try {
        await eng.makeCode({ team: { tid: tm.tid, name: tm.name } });
      } catch (err) {
        return panTeam(err.message);
      }
      return panTeam();
    }
    if (a === "teamapprove") {
      await eng.teamApprove(t.dataset.k);
      return panTeam();
    }
    if (a === "teamdecline") {
      await eng.teamDecline(t.dataset.k);
      return panTeam();
    }
    if (a === "teamrm") {
      await eng.teamRemove(t.dataset.k);
      return panTeam();
    }
    if (a === "teamleave") {
      await eng.teamLeave();
      return panTeam();
    }
    if (a === "teamadd") {
      const k = t.dataset.k;
      if (!k || k === eng.pk || C.get(k)?.status === "known") return panTeam();
      const nm = t.dataset.n || "New contact";
      const c = { pk: k, name: nm, status: "known", pin: false, ts: 0, read: 0, ai: false, theirName: nm };
      C.set(k, c);
      await contactPut(c);
      all();
      doSend({ text: "Hi! I am on your Transmit team." }, k);
      return panTeam();
    }
    if (a === "teamshare") {
      const tm = await eng.team(), k = (await eng.codes()).filter((x) => tm && x.team && x.team.tid === tm.tid).sort((x, y) => y.at - x.at)[0];
      if (!k) return;
      const msg = `Join my team on Transmit (by Dumb Donkey). Team code: ${fmtCode(k.code)} (good for 24 hours).
Get the app: ${SHARE_URL}
Then tap + and choose Enter a code.`;
      try {
        if (navigator.share) await navigator.share({ text: msg });
        else {
          await navigator.clipboard.writeText(msg);
          t.textContent = "Message copied";
        }
      } catch (err) {
      }
      return;
    }
    if (a === "codecopy2") {
      const was = t.textContent;
      try {
        await navigator.clipboard.writeText(t.dataset.code);
        t.textContent = "Copied";
        setTimeout(() => {
          t.textContent = was;
        }, 1200);
      } catch (err) {
      }
      return;
    }
    if (a === "gotounread") {
      tab = "un";
      return renderList();
    }
    if (a === "talknext") return talkStep(1);
    if (a === "talkprev") return talkStep(-1);
    if (a === "talkchat") {
      const c = talkCur();
      if (c) {
        tab = "all";
        open(c.pk);
      }
      return;
    }
    if (a === "codego") return codeGo();
    if (a === "savenamec") {
      const v = $("#myname").value.trim();
      if (!v) return;
      await metaSet("profile", { name: v });
      myName = v;
      return panShare();
    }
    if (a === "gcreate") return createGroup();
    if (a === "livewall") {
      S.liveWall = S.liveWall === false;
      await saveSettings();
      return panSet();
    }
    if (a === "cartopen") return panCartridges();
    if (a === "gamenew") return gmInvite(sel);
    if (a === "gmaccept") {
      const r = GM.get(t.dataset.gid);
      if (!r) return;
      closePan();
      r.st = "on";
      gmCreate(r);
      await gmSave(r);
      await gmSend(r, { t: "acc" });
      (r.q || []).forEach((m) => r.game.receive(m));
      r.q = [];
      renderList();
      return gmOpen(r);
    }
    if (a === "gmdecline") {
      const r = GM.get(t.dataset.gid);
      closePan();
      if (!r) return;
      await gmSend(r, { t: "dec" });
      GM.delete(r.gid);
      gmSeen(r.gid);
      await metaSet("gmidx", [...GM.keys()]);
      return renderList();
    }
    if (a === "gamebot") return gmPractice();
    if (a === "gmquit") {
      if (gmPractice.ui) gmPractice.ui.destroy();
      gmPractice.ui = null;
      return closePan();
    }
    if (a === "gmhide") {
      for (const r of GM.values()) if (r.ui) {
        r.ui.destroy();
        r.ui = null;
      }
      tab = "all";
      return goHome();
    }
    if (a === "gmopen") {
      const r = GM.get(t.dataset.gid);
      return r && gmOpen(r);
    }
    if (a === "plusfile") {
      closePan();
      return $("#afile").click();
    }
    if (a === "plusemo") return panEmoji();
    if (a === "avibe") {
      S.alertVibe = t.dataset.v;
      await saveSettings();
      try {
        navigator.vibrate({ ping: [90, 60, 90, 60, 260], double: [220, 110, 220], long: [700], off: [] }[S.alertVibe]);
      } catch (err) {
      }
      return panSet();
    }
    if (a === "askon") {
      const m = $("#askmsg") || $("#altmsg");
      if (m) {
        m.className = "msgline";
        m.textContent = "Turning on\u2026";
      }
      try {
        await alertsOn();
      } catch (e2) {
        const m2 = $("#askmsg");
        if (m2) {
          m2.className = "msgline bad";
          m2.textContent = e2.message || "Could not turn on alerts.";
          if (!document.querySelector("#pan [data-act=askskip]")) m2.insertAdjacentHTML("afterend", '<span class="pb g" data-act="askskip">Continue without alerts</span>');
        } else {
          closePan();
          pan(`${head("Alerts")}<div class="msgline bad">${esc3(e2.message || "Could not turn on alerts.")}</div><span class="pb g" data-act="closepan">Close</span>`, true);
        }
        return;
      }
      return askDone();
    }
    if (a === "onbinst") {
      if (deferredInstall) {
        const d = deferredInstall;
        deferredInstall = null;
        try {
          d.prompt();
          const r = await d.userChoice;
          if (r && r.outcome === "accepted") return onb("installed");
        } catch (e2) {
        }
      }
      return onb("howinst");
    }
    if (a === "onbforce") {
      onb.force = true;
      return onb("welcome");
    }
    if (a === "instgo") {
      if (deferredInstall) {
        await installGo();
        return askDone();
      }
      return panInstallHelp();
    }
    if (a === "instbtn") return installGo();
    if (a === "appupd") {
      try {
        AND.installUpdate();
        const m = $("#appbars");
        if (m) m.textContent = "Downloading\u2026 Android may ask you to confirm.";
      } catch (err) {
      }
      return;
    }
    if (a === "bksend") {
      try {
        await bkSend();
      } catch (err) {
      }
      return;
    }
    if (a === "bkskip") {
      S.bkAsk = Date.now();
      await saveSettings();
      renderList();
      return;
    }
    if (a === "instskip") {
      S.instHide = Date.now();
      await saveSettings();
      renderList();
      return;
    }
    if (a === "askskip") {
      if (t.classList.contains("altx")) {
        S.altHide = Date.now();
        await saveSettings();
      }
      return askDone();
    }
    if (a === "alertson" || a === "alertsoff" || a === "alertstest") {
      const m = () => document.querySelector("#almsg");
      if (m()) m().textContent = a === "alertson" ? "Turning on\u2026" : a === "alertstest" ? "Sending\u2026" : "Turning off\u2026";
      try {
        if (a === "alertson") await alertsOn();
        else if (a === "alertsoff") await alertsOff();
        else {
          const sub = await alertsSub();
          const r = await alertsCall("/test", { proof: eng.proof("test", sub ? sub.endpoint : "") });
          if (m()) m().textContent = r.sent ? "Sent. It should arrive in a few seconds. (If the app is open on screen, no alert is shown.)" : "The helper could not reach this device.";
          return;
        }
        return panSet();
      } catch (err) {
        if (m()) {
          m().className = "msgline bad";
          m().textContent = err.message;
        }
        return;
      }
    }
    if (a === "bkcheck") return $("#cfile").click();
    if (a === "bkshare") {
      try {
        const b = await makeBackup({ password: await metaGet("bkpw") }), name = fileName(/* @__PURE__ */ new Date(), acctTag(eng.npub)), file = new File([b.bytes], name, { type: "application/json" });
        if (navigator.canShare({ files: [file] })) {
          await navigator.share({ files: [file], title: "Transmit backup" });
          bkStat = { ...bkStat || {}, at: now3(), name, counts: b.counts, err: void 0, manual: true };
          await metaSet("bkstat", bkStat);
          bkLed();
        }
      } catch (err) {
        if (err.name !== "AbortError") bkStat = { ...bkStat || {}, err: err.message };
      }
      return panBackup();
    }
    if (a === "rmerge" && pendingSnap) {
      const s2 = pendingSnap;
      pendingSnap = null;
      try {
        await safetyCopy();
        return restoreResult(await restoreMerge(s2));
      } catch (err) {
        return pan(`<h3>Could not restore</h3><div class="warn">${esc3(err.message)}</div><span class="pb g" data-act="closepan">Close</span>`);
      }
    }
    if (a === "rswitch" && pendingSnap) {
      const s2 = pendingSnap;
      pendingSnap = null;
      try {
        await safetyCopy();
        const keep = { bkdir: await metaGet("bkdir"), bkpw: await metaGet("bkpw") };
        await eng.stop();
        await wipeAll();
        await restoreFresh(s2);
        for (const [k, v] of Object.entries(keep)) if (v) await metaSet(k, v);
        return location.reload();
      } catch (err) {
        return pan(`<h3>Could not switch</h3><div class="warn">${esc3(err.message)}</div><span class="pb g" data-act="closepan">Close</span>`);
      }
    }
    if (a === "invname") {
      const v = $("#myname").value.trim();
      if (!v) {
        $("#myname").focus();
        return;
      }
      await metaSet("profile", { name: v });
      myName = v;
      return panAdd("join", "", t.dataset.t);
    }
    if (a === "installapp") {
      if (deferredInstall) {
        deferredInstall.prompt();
        deferredInstall = null;
      }
      return panSet();
    }
    if (a === "copyweb") {
      try {
        await navigator.clipboard.writeText(SHARE_URL);
        t.textContent = "Copied";
      } catch (err) {
        t.textContent = SHARE_URL;
      }
      return;
    }
    if (a === "updapp") {
      const m = document.querySelector("#updmsg");
      if (m) m.textContent = "Updating\u2026";
      return applyUpdate();
    }
    if (a === "webalerts") {
      if (S.webAlerts === true) S.webAlerts = false;
      else {
        let ok = "Notification" in window && Notification.permission === "granted";
        if (!ok && "Notification" in window) ok = await Notification.requestPermission() === "granted";
        S.webAlerts = ok;
      }
      await saveSettings();
      return panSet();
    }
    if (a === "viewimg") return viewImg(t.dataset.id);
    if (a === "savefile") return saveAtt(t.dataset.id);
    if (a === "attsend") return sendAtt();
    if (a === "attcancel") {
      pendingAtt = null;
      return closePan();
    }
    if (a === "gaccept") {
      const c = C.get(t.dataset.pk);
      c.status = "known";
      await contactPut(c);
      eng.syncState(c);
      all();
      return open(c.pk);
    }
    if (a === "gadd") return panGroupAdd(t.dataset.pk);
    if (a === "gaddgo") {
      const c = C.get(t.dataset.pk), picks = [...document.querySelectorAll(".gpick:checked")].map((x) => x.value);
      if (!picks.length) {
        $("#gerr").textContent = "Choose at least one person.";
        return;
      }
      if (c.members.length + picks.length > 12) {
        $("#gerr").textContent = "A group can have up to 12 people.";
        return;
      }
      await groupChange(c, [...c.members, ...picks], `${myName || "Someone"} added ${picks.map((x) => personName(c, x)).join(", ")}`);
      all();
      return panGroup(c.pk, "Added");
    }
    if (a === "grm") {
      const c = C.get(t.dataset.pk), x = t.dataset.m;
      const nm = personName(c, x);
      await groupChange(c, c.members.filter((y) => y !== x), `${myName || "Someone"} removed ${nm}`);
      all();
      return panGroup(c.pk, "Removed");
    }
    if (a === "grename") {
      const c = C.get(t.dataset.pk), v = $("#rn").value.trim();
      if (!v) {
        $("#optmsg").textContent = "Type a name first.";
        return;
      }
      const was = c.name;
      c.name = v.slice(0, 40);
      await groupChange(c, c.members, `${myName || "Someone"} renamed the group from "${was}" to "${c.name}"`);
      all();
      return panGroup(c.pk, "Saved");
    }
    if (a === "gleaveask") {
      const c = C.get(t.dataset.pk);
      return pan(`<h3>${c.removed ? "Delete" : "Leave"} this group?</h3><p class="warn" style="color:var(--tx)">${c.removed ? "The messages are removed from this device." : "The other people are told you left, and the messages are removed from this device. Someone has to add you again to rejoin."}</p><span class="pb on" style="background:var(--bad);border-color:var(--bad);color:#fff" data-act="gleavego" data-pk="${c.pk}">${c.removed ? "Delete group" : "Leave group"}</span><span class="pb g" data-act="chatopts" data-pk="${c.pk}">Cancel</span>`);
    }
    if (a === "gleavego") return leaveGroup(t.dataset.pk);
    if (a === "invite") return panAdd("invite");
    if (a === "newjoin") return panAdd("join");
    if (a === "invmode") {
      invMode = t.dataset.v === "have" ? "have" : "new";
      return panAdd("invite");
    }
    if (a === "copyinvmsg" || a === "copyinv") {
      try {
        await navigator.clipboard.writeText(a === "copyinv" ? invMode === "have" ? makeInvite() : inviteLink() : inviteMessage());
        $("#invmsg").textContent = a === "copyinv" ? invMode === "have" ? "Code copied." : "Link copied." : "Invite message copied. Paste it to your coworker.";
      } catch (err) {
        $("#invmsg").textContent = "Could not copy. Select the invite above and copy it by hand.";
      }
      return;
    }
    if (a === "savename2") {
      const v = $("#myname").value.trim();
      if (!v) return;
      await metaSet("profile", { name: v });
      myName = v;
      return panAdd("invite");
    }
    if (a === "syncself") {
      S.syncSelf = S.syncSelf === false;
      await saveSettings();
      return panSet();
    }
    if (a === "ctxclear") {
      clearCtx();
      if (sel) $("#inp").value = drafts[sel] || "";
      syncSend();
      return;
    }
    if (a === "mreply") return setCtx("reply", t.dataset.id);
    if (a === "mreact") return panReact(t.dataset.id);
    if (a === "react") return doReact(t.dataset.id, t.dataset.e);
    if (a === "mmore") return panMsg(t.dataset.id);
    if (a === "mcopy") {
      const m = findMsg(t.dataset.id);
      try {
        await navigator.clipboard.writeText(m.text);
        t.textContent = "Copied";
        setTimeout(() => closePan(), 500);
      } catch (err) {
        t.textContent = "Copy failed";
      }
      return;
    }
    if (a === "medit") {
      closePan();
      return setCtx("edit", t.dataset.id);
    }
    if (a === "mfwd") return panFwd(t.dataset.id);
    if (a === "fwdgo") {
      const m = findMsg(t.dataset.id);
      closePan();
      await doSend({ text: m.text }, t.dataset.pk);
      return open(t.dataset.pk);
    }
    if (a === "mdelme") return delForMe(t.dataset.id);
    if (a === "mdelall") return pan(`<h3>Delete for everyone?</h3><p class="warn" style="color:var(--tx)">The message is removed for both of you. They will see "This message was deleted." This works only if their app is open or opens later.</p><span class="pb on" style="background:var(--bad);border-color:var(--bad);color:#fff" data-act="mdelall2" data-id="${esc3(t.dataset.id)}">Delete for everyone</span><span class="pb g" data-act="closepan">Cancel</span>`);
    if (a === "mdelall2") return delForAll(t.dataset.id);
    if (a === "emo") {
      const i4 = $("#inp"), st = i4.selectionStart ?? i4.value.length, en = i4.selectionEnd ?? st;
      i4.value = i4.value.slice(0, st) + t.dataset.e + i4.value.slice(en);
      closePan();
      i4.focus();
      const pos = st + t.dataset.e.length;
      i4.setSelectionRange(pos, pos);
      if (sel) drafts[sel] = i4.value;
      syncSend();
      return;
    }
    if (a === "jump") {
      const el = document.querySelector(`[data-mid="${CSS.escape(t.dataset.id)}"]`);
      if (el) {
        el.scrollIntoView({ block: "center", behavior: "smooth" });
        el.classList.add("flash");
        setTimeout(() => el.classList.remove("flash"), 1600);
      }
      return;
    }
    if (a === "savename") {
      const v = $("#myname").value.trim();
      await metaSet("profile", { name: v });
      myName = v;
      meChip();
      const ml = document.querySelector("#namemsg");
      if (ml) ml.textContent = v ? "Saved. People you chat with will see this name." : "Name cleared.";
      return;
    }
    if (a === "optpin" || a === "optmute" || a === "optarch" || a === "optunread") {
      const c = C.get(t.dataset.pk);
      if (a === "optpin") c.pin = !c.pin;
      if (a === "optmute") c.muted = !c.muted;
      if (a === "optarch") c.archived = !c.archived;
      if (a === "optunread") c.markedUnread = true;
      await contactPut(c);
      if (a !== "optunread") eng.syncState(c);
      const gone = a === "optarch" && c.archived || a === "optunread";
      if (gone && sel === c.pk) {
        sel = null;
        closePan();
        return all();
      }
      all();
      return panChatOpts(c.pk, a === "optmute" ? c.muted ? "Muted: no sounds or alerts from this chat" : "Unmuted" : a === "optarch" ? c.archived ? "Archived" : "Back in your chats" : "Done");
    }
    if (a === "gotoarch") {
      tab = "arch";
      hl = 0;
      return renderList();
    }
    if (a === "gotoall") {
      tab = "all";
      hl = 0;
      return renderList();
    }
    if (a === "markall") {
      for (const c of known()) {
        if (unreadOf(c) > 0) {
          c.markedUnread = false;
          c.read = readMark(c);
          await contactPut(c);
          ackRead(c.pk);
        }
      }
      return all();
    }
    if (a === "dndopen") return panSet();
    if (a === "dnd") {
      S.dndUntil = +t.dataset.v ? t.dataset.v === "tomorrow" ? nextMorning() : now3() + +t.dataset.v : 0;
      await saveSettings();
      dndChip();
      return panSet();
    }
    if (a === "receipts") {
      S.receipts = S.receipts === false;
      await saveSettings();
      return panSet();
    }
    if (a === "typingset") {
      S.typing = S.typing === false;
      await saveSettings();
      return panSet();
    }
    if (a === "chatopts") return panChatOpts(t.dataset.pk);
    if (a === "copyaddr") {
      try {
        await navigator.clipboard.writeText(npubOf(t.dataset.pk));
        document.querySelector("#optmsg").textContent = "Copied";
      } catch (err) {
        document.querySelector("#optmsg").textContent = "Select the address and copy it by hand";
      }
      return;
    }
    if (a === "rename") {
      const pk = t.dataset.pk, v = document.querySelector("#rn").value.trim();
      if (!v) {
        document.querySelector("#optmsg").textContent = "Type a name first.";
        return;
      }
      const c = C.get(pk);
      c.name = v;
      c.ai = c.ai || /^claude/i.test(v);
      await contactPut(c);
      eng.syncState(c);
      all();
      return panChatOpts(pk, "Saved");
    }
    if (a === "delask") return panConfirm("del", t.dataset.pk);
    if (a === "blockask") return panConfirm("block", t.dataset.pk);
    if (a === "delgo") return removeChat(t.dataset.pk, false);
    if (a === "blockgo") return removeChat(t.dataset.pk, true);
    if (a === "unblock") {
      eng.syncState({ pk: t.dataset.pk, status: "removed" });
      await contactDel(t.dataset.pk);
      C.delete(t.dataset.pk);
      all();
      return panSet();
    }
    if (a === "page") return sendPage();
    if (a === "pin") {
      e.stopPropagation();
      const c = C.get(t.dataset.pk);
      c.pin = !c.pin;
      await contactPut(c);
      eng.syncState(c);
      return all();
    }
    if (t.classList.contains("row") && !a) return open(t.dataset.pk);
    if (id === "pgbn") {
      b0(t);
      return open(t.dataset.pk);
    }
    if (id === "go") return sendText();
    if (id === "add") return panAdd("menu");
    if (id === "set") return panSet();
    if (id === "bled" || a === "bkopen") return panBackup();
    if (a === "closepan") return closePan();
    if (a === "addsave") return addSave();
    if (a === "accept") {
      const pk = t.dataset.pk, inp = document.querySelector(`[data-name="${pk}"]`), name = inp.value.trim();
      if (!name) {
        inp.focus();
        inp.placeholder = "Please type a name first";
        error();
        return;
      }
      const c = C.get(pk);
      c.name = name;
      c.status = "known";
      c.ai = /^claude/i.test(name);
      await contactPut(c);
      eng.syncState(c);
      all();
      return open(pk);
    }
    if (a === "block") {
      const pk = t.dataset.pk, c = C.get(pk);
      c.status = "blocked";
      await contactPut(c);
      eng.syncState(c);
      await msgsDelFor(pk);
      M2.delete(pk);
      return all();
    }
    if (a === "copy" || a === "copy2") {
      try {
        await navigator.clipboard.writeText(eng.npub);
        (document.querySelector("#setmsg") || document.querySelector("#cpmsg")).textContent = "Copied";
      } catch (err) {
        (document.querySelector("#setmsg") || document.querySelector("#cpmsg")).textContent = "Select the address and copy it by hand";
      }
      return;
    }
    if (a === "reveal") return panSet(true);
    if (a === "snd") {
      S.sound = !S.sound;
      await saveSettings();
      return panSet();
    }
    if (a === "sweep") {
      S.sweepMin = +t.dataset.v;
      await saveSettings();
      return panSet();
    }
    if (a === "skin") {
      S.skin = t.dataset.v;
      await saveSettings();
      for (const e2 of document.querySelectorAll(".skinrow [data-act=skin]")) e2.classList.toggle("on", e2.dataset.v === S.skin);
      return;
    }
    if (a === "font") {
      S.font = t.dataset.v;
      await saveSettings();
      return panSet();
    }
    if (a === "size") {
      S.size = t.dataset.v;
      await saveSettings();
      return panSet();
    }
    if (a === "play") {
      const m = [...M2.values()].flat().find((x) => x.id === t.dataset.id);
      if (!m) return;
      playing = toggle(m.audio, m.mime, () => {
        playing = null;
        renderChat();
      }) ? m.id : null;
      return renderChat();
    }
    if (a === "bksave") {
      try {
        await bkSaveFile();
      } catch (err) {
        bkStat = { ...bkStat || {}, err: err.message };
      }
      bkLed();
      return panBackup();
    }
    if (a === "bkfolder") {
      await bkChooseFolder();
      bkLed();
      return panBackup();
    }
    if (a === "bkreenable") {
      await bkReenable();
      bkLed();
      return panBackup();
    }
    if (a === "bkrestore") return $("#rfile").click();
    if (a === "onbrbk") return onb("rbk");
    if (a === "pickfolder") {
      const err = $("#rerr"), box = $("#found");
      err.textContent = "";
      err.style.color = "";
      try {
        onb.dir = await showDirectoryPicker({ id: "transmit-backup", mode: "readwrite", startIn: "documents" });
      } catch (e2) {
        if (e2.name !== "AbortError") err.textContent = "Could not open that folder: " + e2.message;
        return;
      }
      err.style.color = "var(--ok)";
      err.textContent = "Looking\u2026";
      const found = await findBackups(onb.dir);
      onb.found = found;
      err.textContent = "";
      err.style.color = "";
      if (!found.length) {
        box.innerHTML = "";
        err.textContent = 'No Transmit backup found in "' + onb.dir.name + '". Pick the folder that holds files named transmit-backup-\u2026, or use "pick a single file" below.';
        return;
      }
      const when = (f) => new Date(f.at).toLocaleString([], { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });
      const kb2 = (f) => Math.max(1, Math.round(f.size / 1024)), accts = [...new Set(found.map((f) => f.acct || ""))], tagTxt = (f) => f.acct ? "account " + f.acct.toUpperCase() : "older file";
      if (accts.length < 2) box.innerHTML = `<div class="bkst g" style="margin-top:12px"><b>FOUND YOUR BACKUP</b>${esc3(found[0].name)}<br>${when(found[0])} \xB7 ${kb2(found[0])} KB${found[0].kind === "password" ? " \xB7 locked with a PIN" : ""}</div><span class="pb on" data-act="usefound" data-i="0">Restore this</span>${found.length > 1 ? `<div class="hh">Other backups in this folder</div>${found.slice(1, 6).map((f, i4) => `<span class="pb g" data-act="usefound" data-i="${i4 + 1}">${esc3(when(f))}</span>`).join("")}` : ""}`;
      else box.innerHTML = `<div class="bkst a" style="margin-top:12px"><b>THIS FOLDER HOLDS BACKUPS FROM ${accts.length} DIFFERENT ACCOUNTS</b>Choose the account you want this device to become. You will see what is inside before anything is restored.</div>${accts.map((t2) => {
        const f = found.find((x) => (x.acct || "") === t2);
        return `<span class="pb ${found.indexOf(f) === 0 ? "on" : ""}" data-act="usefound" data-i="${found.indexOf(f)}">${esc3(tagTxt(f))} \xB7 newest ${esc3(when(f))}</span>`;
      }).join("")}<div class="hh">All backups in this folder</div>${found.slice(0, 8).map((f, i4) => `<span class="pb g" data-act="usefound" data-i="${i4}">${esc3(tagTxt(f))} \xB7 ${esc3(when(f))}</span>`).join("")}`;
      return;
    }
    if (a === "usefound") {
      const f = onb.found[+t.dataset.i];
      onb.bytes = new Uint8Array(await f.file.arrayBuffer());
      onb.pick = f;
      if (f.kind === "password") {
        $("#rsec").style.display = "block";
        $("#rsecl").textContent = "This backup has a PIN. Type it.";
        $("#rw").type = "password";
        $("#rw").setAttribute("inputmode", "numeric");
        $("#rw").focus();
        return;
      }
      return previewRestore(onb.bytes, "");
    }
    if (a === "onbrbkgo") return previewRestore(onb.bytes, $("#rw").value);
    if (a === "rgo") return finishRestore(onb.bytes, onb.secret || "");
    if (a === "rcancel") {
      onb.bytes = null;
      const p = $("#rprev");
      if (p) p.innerHTML = "";
      return;
    }
    if (a === "bkpwset") return pan(`<h3>Lock backups with a PIN</h3><p class="warn">Choose a PIN. Restoring a backup will ask for it. A PIN is a light lock, not a vault: 6 or more digits is safer. If you forget it, those backups cannot be opened.</p><label>PIN (4 to 12 digits)</label><input type="text" id="pw1" inputmode="numeric" maxlength="12" autocomplete="off"><label>Type it again</label><input type="text" id="pw2" inputmode="numeric" maxlength="12" autocomplete="off"><div class="msgline bad" id="pwerr"></div><span class="pb on" data-act="bkpwsave">Save PIN</span><span class="pb g" data-act="bkpwcancel">Cancel</span>`);
    if (a === "bkpwcancel") return panBackup();
    if (a === "bkpwsave") {
      const p1 = $("#pw1").value, p2 = $("#pw2").value, er = $("#pwerr");
      if (!/^\d{4,12}$/.test(p1)) {
        er.textContent = "Use 4 to 12 digits, numbers only.";
        return;
      }
      if (p1 !== p2) {
        er.textContent = "The two do not match.";
        return;
      }
      await metaSet("bkpw", p1);
      bkFp = null;
      await bkRun();
      return panBackup();
    }
    if (a === "bkpwoff") {
      await metaSet("bkpw", null);
      bkFp = null;
      await bkRun();
      return panBackup();
    }
    if (a === "onbnew") {
      await eng.activate(newWords());
      await activated();
      return afterActivate();
    }
    if (a === "onbback") return onb("welcome");
    if (a === "nudgego") {
      await bkChooseFolder();
      bkLed();
      return panBackup();
    }
  });
  function b0() {
  }
  $("#fq").addEventListener("input", () => {
    if (INVITE_RE.test($("#fq").value)) {
      const v = $("#fq").value;
      $("#fq").value = "";
      q = "";
      renderList();
      return panAdd("join", "", v);
    }
    q = $("#fq").value;
    hl = 0;
    if (tab === "un") tab = "all";
    renderList();
  });
  $("#fq").addEventListener("keydown", (e) => {
    const r = results();
    if (e.key === "ArrowDown") {
      hl = Math.min(r.length - 1, hl + 1);
      renderList();
      e.preventDefault();
    } else if (e.key === "ArrowUp") {
      hl = Math.max(0, hl - 1);
      renderList();
      e.preventDefault();
    } else if (e.key === "Enter" && r[hl]) open(r[hl].pk);
    else if (e.key === "Escape") {
      e.stopPropagation();
      q = "";
      $("#fq").value = "";
      renderList();
      if (sel) $("#inp").focus();
      else $("#fq").blur();
    }
  });
  $("#inp").addEventListener("keydown", (e) => {
    if (e.key === "Enter") sendText();
    else if (e.key === " ") typeSpace();
    else if (e.key.length === 1 && !e.ctrlKey && !e.metaKey) typeKey();
  });
  $("#inp").addEventListener("input", () => {
    if (sel) drafts[sel] = $("#inp").value;
    syncSend();
    onTypingKey();
  });
  document.addEventListener("keydown", (e) => {
    if (e.target.dataset && e.target.dataset.reply !== void 0 && e.key === "Enter") return quickReply(e.target.dataset.reply);
    if (e.target.dataset && e.target.dataset.name !== void 0 && e.key === "Enter") return document.querySelector(`[data-act=accept][data-pk="${e.target.dataset.name}"]`).click();
  });
  $("#afile").addEventListener("change", () => {
    const f = $("#afile").files[0];
    $("#afile").value = "";
    if (f) attach(f);
  });
  document.addEventListener("paste", (e) => {
    if (!sel || $("#pan").classList.contains("on") || $("#onb").classList.contains("on")) return;
    const f = [...e.clipboardData?.files || []][0];
    if (f) {
      e.preventDefault();
      attach(f);
    }
  });
  var pendingSnap = null;
  $("#cfile").addEventListener("change", async () => {
    const f = $("#cfile").files[0];
    $("#cfile").value = "";
    if (!f) return;
    try {
      const snap = await readBackup(await f.arrayBuffer(), await metaGet("bkpw")), same = await sameAccount(snap);
      const c = (k, fld) => snap.msgs.filter((m) => m.kind === k && m[fld]).length, when = new Date((snap.at || 0) * 1e3).toLocaleString([], { dateStyle: "medium", timeStyle: "short" });
      pan(`<h3>This backup is good</h3><div class="bkst g"><b>${snap.check ? "CHECKSUM VERIFIED" : "OPENS FINE (older file, no checksum)"}</b>Saved ${esc3(when)}<br>Account: ${esc3(snap.profile && snap.profile.name || "no name saved")} ${same ? "(this device)" : "(a different account)"}<br>${snap.contacts.length} chats \xB7 ${snap.msgs.length} messages<br>${c("img", "data")} pictures \xB7 ${c("voice", "audio")} voice memos \xB7 ${c("file", "data")} files</div><p class="warn">Nothing was changed. To use it, press Restore from a file.</p><span class="pb g" data-act="closepan">Close</span>`);
    } catch (e) {
      pan(`<h3>This backup has a problem</h3><div class="bkst r"><b>CANNOT USE IT</b>${esc3(e.message)}</div><span class="pb g" data-act="closepan">Close</span>`);
    }
  });
  var sameAccount = async (snap) => JSON.stringify(snap.id) === JSON.stringify(await metaGet("id"));
  async function safetyCopy() {
    if (bkDir) await bkRun();
    else {
      const b = await makeBackup({ password: await metaGet("bkpw") });
      download(b.bytes, "transmit-before-restore.json");
    }
  }
  async function restoreResult(r) {
    await loadData();
    all();
    pan(`<h3>Restored</h3><div class="bkst g"><b>NOTHING WAS DELETED</b>${r.newC} chats and ${r.newM} messages added<br>${r.pics} pictures \xB7 ${r.voice} voice memos \xB7 ${r.files} files<br>A safety copy was saved first</div><br><span class="pb g" data-act="closepan">Close</span>`);
  }
  $("#rfile").addEventListener("change", async () => {
    const f = $("#rfile").files[0];
    $("#rfile").value = "";
    if (!f) return;
    try {
      const snap = await readBackup(await f.arrayBuffer(), await metaGet("bkpw"));
      const pc = snap.msgs.filter((m) => m.kind === "img" && m.data).length, vc = snap.msgs.filter((m) => m.kind === "voice" && m.audio).length;
      if (await sameAccount(snap)) {
        await safetyCopy();
        return restoreResult(await restoreMerge(snap));
      }
      pendingSnap = snap;
      const who = snap.profile && snap.profile.name || "another account";
      pan(`<h3>This backup is from a different account</h3><div class="bkst a"><b>${esc3(who.toUpperCase())}</b>${snap.contacts.length} chats \xB7 ${snap.msgs.length} messages \xB7 ${pc} pictures \xB7 ${vc} voice memos<br>It is NOT the account on this device.</div><p class="warn" style="color:var(--tx)">Choose how to use it:</p><span class="pb on" data-act="rswitch">Switch this device to that account</span><div class="warn">This device becomes ${esc3(who)}. New messages, groups and pictures then show here exactly like on the other device. What is on this device now is saved to a safety file first.</div><span class="pb" data-act="rmerge">Only add its chats and pictures here</span><div class="warn">Keeps this device's own account. The old chats appear here, but they are history only: new messages for the other account will not arrive here.</div><span class="pb g" data-act="closepan">Cancel</span>`);
    } catch (e) {
      pan(`<h3>Could not restore</h3><div class="warn">${esc3(e.message)}</div><span class="pb g" data-act="closepan">Close</span>`);
    }
  });
  $("#mic").addEventListener("pointerdown", (e) => {
    e.preventDefault();
    unlock();
    if (rec && micClick) return micEnd(false);
    micStart();
  });
  window.addEventListener("pointerup", () => {
    if (!micHeld && !rec) return;
    if (Date.now() - micDownAt < 400 && !micClick) {
      micClick = true;
      if (rec) $("#miclbl").textContent = "Click to send";
      return;
    }
    if (micClick) return;
    if (rec) micEnd(false);
    else micHeld = false;
  });
  document.addEventListener("keydown", (e) => {
    if ((e.key === "PageUp" || e.key === "PageDown") && !e.ctrlKey && !e.altKey) {
      const lg = $("#log");
      lg.scrollBy({ top: (e.key === "PageUp" ? -1 : 1) * lg.clientHeight * 0.8 });
      e.preventDefault();
      return;
    }
    const typing = e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA";
    if (e.key === "/" && !typing || (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      $("#fq").focus();
      $("#fq").select();
    } else if (e.altKey && e.key.toLowerCase() === "n") {
      e.preventDefault();
      nextUnread();
    } else if (e.altKey && (e.key === "ArrowUp" || e.key === "ArrowDown")) {
      e.preventDefault();
      cycleChat(e.key === "ArrowUp" ? -1 : 1);
    } else if (e.key === "Escape") {
      if (rec) micEnd(true);
      else if ($("#pan").classList.contains("on")) closePan();
      else if (sel) goHome();
    }
  });
  addEventListener("focus", () => {
    const c = C.get(sel);
    if (c && unreadOf(c)) {
      c.read = readMark(c);
      contactPut(c);
      all();
      ackRead(c.pk);
    }
  });
  addEventListener("beforeunload", () => {
    eng.stop();
  });
  (async function boot() {
    S = await getSettings();
    setSound(S.sound);
    applySize();
    applySkin();
    applyWall();
    myName = (await metaGet("profile") || {}).name || "";
    if (await eng.load()) {
      await loadData();
      await eng.start();
      andSync();
      wire();
      await ensureGuide();
      all();
      openPendingInvite();
      setTimeout(() => {
        for (const c of known()) for (const m of msgsOf(c.pk)) if (m.dir === "in" && !m.dlv && !m.local && !m.recalled && m.kind !== "page" && now3() - m.t < 3 * 86400) queueReceipt(c.pk, "delivered", m.id);
      }, 3e3);
    } else {
      onb("welcome");
      renderChat();
    }
    await bkLoad();
    function backOnce() {
      if ($("#onb").classList.contains("on")) return false;
      if ($("#pan").classList.contains("on")) {
        closePan();
        return true;
      }
      if (sel) {
        goHome();
        return true;
      }
      if ($("#fq").value) {
        $("#fq").value = "";
        q = "";
        renderList();
        return true;
      }
      if (tab !== "all") {
        tab = "all";
        renderList();
        return true;
      }
      return false;
    }
    if (WEB) {
      const trap = () => {
        try {
          history.pushState({ tx: "trap" }, "");
        } catch (e) {
        }
      };
      try {
        history.replaceState({ tx: "root" }, "");
      } catch (e) {
      }
      trap();
      addEventListener("popstate", () => {
        if (backOnce()) trap();
        else history.back();
      });
    }
    if (WEB) {
      setTimeout(alertsRefresh, 4e3);
      updatedBanner();
      checkUpdate();
      setInterval(checkUpdate, 6e5);
      document.addEventListener("visibilitychange", () => {
        if (!document.hidden) checkUpdate();
      });
    }
    {
      let lastCatch = 0;
      const catchUp = (force) => {
        if (document.hidden || !eng.pk || !force && Date.now() - lastCatch < 4e3) return;
        lastCatch = Date.now();
        eng.revive().catch(() => {
        }).finally(() => eng.sweep().catch(() => {
        }));
      };
      document.addEventListener("visibilitychange", () => catchUp());
      addEventListener("online", () => catchUp());
      addEventListener("focus", () => catchUp());
      addEventListener("pageshow", () => catchUp());
      setInterval(() => catchUp(true), 6e4);
    }
    window.TX = { gm: GM, talk: TK, join: (v) => panAdd("join", "", v), invitePanel: () => panAdd("invite"), qrSvg, inviteLink, decodeQr, eng, store: store_exports, backup: backup_exports, guide: guide_exports, snd: sound_exports, makeInvite, parseInvite, drafts, flush: flushReceipts, reload: async () => {
      await loadData();
      all();
    }, C: () => C, M: () => M2, open, S: () => S, ui: { tab: () => tab, sel: () => sel }, bk: { setStat: (o) => {
      bkStat = o;
      bkLed();
    }, run: bkRun, setDir: (h) => {
      bkDir = h;
      bkFolder = "ok";
    }, stat: () => ({ bkStat, bkFolder }), led: bkLed, tick: bkTick } };
  })();
})();
/*! Bundled license information:

@noble/hashes/utils.js:
  (*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) *)

@noble/curves/utils.js:
@noble/curves/abstract/modular.js:
@noble/curves/abstract/curve.js:
@noble/curves/abstract/weierstrass.js:
@noble/curves/secp256k1.js:
  (*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) *)

@noble/ciphers/utils.js:
  (*! noble-ciphers - MIT License (c) 2023 Paul Miller (paulmillr.com) *)

@scure/base/index.js:
  (*! scure-base - MIT License (c) 2022 Paul Miller (paulmillr.com) *)

@scure/bip39/index.js:
  (*! scure-bip39 - MIT License (c) 2022 Patricio Palladino, Paul Miller (paulmillr.com) *)

@scure/bip32/index.js:
  (*! scure-bip32 - MIT License (c) 2022 Patricio Palladino, Paul Miller (paulmillr.com) *)
*/
