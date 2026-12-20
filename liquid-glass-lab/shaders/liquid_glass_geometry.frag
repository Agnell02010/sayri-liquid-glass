#version 300 es
precision mediump float;
precision highp int;

uniform highp float uShapeData[112];
uniform highp vec4 uOpticalProps;
uniform highp vec2 uShapeSettings;
uniform highp float uNativeEdge;
uniform highp vec2 uSize;

in highp vec2 _fragCoord;
layout(location = 0) out highp vec4 fragColor;

void main()
{
    bool _1605 = false;
    int _1190 = int(uShapeSettings.x);
    highp float _31973 = 0.0;
    do
    {
        _1605 = _1190 <= 0;
        if (_1605)
        {
            _31973 = 1000000000.0;
            break;
        }
        highp vec2 _1835 = vec2(uShapeData[1], uShapeData[2]);
        highp vec2 _1840 = vec2(uShapeData[3], uShapeData[4]);
        highp float _31900 = 0.0;
        do
        {
            if (uShapeData[0] == 1.0)
            {
                highp vec2 _1869 = _fragCoord - _1835;
                highp vec2 _1872 = _1840 * vec2(0.5);
                highp float _31899 = 0.0;
                do
                {
                    if (uShapeData[5] == uShapeData[6])
                    {
                        highp float _2012 = min(_1872.x, _1872.y);
                        highp float _2015 = min(uShapeData[5], _2012);
                        highp float _2019 = min(_2015 * 1.52799999713897705078125, _2012);
                        highp float _2028 = log2(clamp(1.0 - (0.292893230915069580078125 * (_2015 / max(_2019, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                        highp float _2029 = (-1.0) / _2028;
                        highp vec2 _2054 = (abs(_1869) - _1872) + vec2(_2019);
                        highp vec2 _2057 = max(_2054, vec2(0.0));
                        highp float _2062 = max(_2057.x, _2057.y);
                        highp float _31898 = 0.0;
                        if (_2062 > 9.9999997473787516355514526367188e-05)
                        {
                            highp vec2 _2069 = _2057 / vec2(_2062);
                            _31898 = _2062 * exp2(((-1.0) * _2028) * log2(max(exp2(_2029 * log2(max(_2069.x, 9.9999997473787516355514526367188e-05))) + exp2(_2029 * log2(max(_2069.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                        }
                        else
                        {
                            _31898 = 0.0;
                        }
                        _31899 = (min(max(_2054.x, _2054.y), 0.0) + _31898) - _2019;
                        break;
                    }
                    highp float _1944 = min(_1872.x, _1872.y);
                    highp float _1947 = min(uShapeData[5], _1944);
                    highp float _1950 = min(uShapeData[6], _1944);
                    highp float _1954 = min(_1947 * 1.52799999713897705078125, _1944);
                    highp float _1963 = log2(clamp(1.0 - (0.292893230915069580078125 * (_1947 / max(_1954, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                    highp float _1964 = (-1.0) / _1963;
                    highp vec2 _2135 = abs(_1869) - _1872;
                    highp vec2 _2138 = _2135 + vec2(_1954);
                    highp vec2 _2141 = max(_2138, vec2(0.0));
                    highp float _2146 = max(_2141.x, _2141.y);
                    highp float _31895 = 0.0;
                    if (_2146 > 9.9999997473787516355514526367188e-05)
                    {
                        highp vec2 _2153 = _2141 / vec2(_2146);
                        _31895 = _2146 * exp2(((-1.0) * _1963) * log2(max(exp2(_1964 * log2(max(_2153.x, 9.9999997473787516355514526367188e-05))) + exp2(_1964 * log2(max(_2153.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                    }
                    else
                    {
                        _31895 = 0.0;
                    }
                    highp float _1973 = min(_1950 * 1.52799999713897705078125, _1944);
                    highp float _1982 = log2(clamp(1.0 - (0.292893230915069580078125 * (_1950 / max(_1973, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                    highp float _1983 = (-1.0) / _1982;
                    highp vec2 _2222 = _2135 + vec2(_1973);
                    highp vec2 _2225 = max(_2222, vec2(0.0));
                    highp float _2230 = max(_2225.x, _2225.y);
                    highp float _31897 = 0.0;
                    if (_2230 > 9.9999997473787516355514526367188e-05)
                    {
                        highp vec2 _2237 = _2225 / vec2(_2230);
                        _31897 = _2230 * exp2(((-1.0) * _1982) * log2(max(exp2(_1983 * log2(max(_2237.x, 9.9999997473787516355514526367188e-05))) + exp2(_1983 * log2(max(_2237.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                    }
                    else
                    {
                        _31897 = 0.0;
                    }
                    _31899 = mix((min(max(_2138.x, _2138.y), 0.0) + _31895) - _1954, (min(max(_2222.x, _2222.y), 0.0) + _31897) - _1973, smoothstep(-2.0, 2.0, _1869.y));
                    break;
                } while(false);
                _31900 = _31899;
                break;
            }
            else
            {
                if (uShapeData[0] == 2.0)
                {
                    highp vec2 _1882 = _fragCoord - _1835;
                    highp vec2 _2297 = max(_1840 * vec2(0.5), vec2(9.9999997473787516355514526367188e-05));
                    highp float _2308 = length(_1882 * (vec2(1.0) / _2297));
                    _31900 = (_2308 * (_2308 - 1.0)) / max(length(_1882 * (vec2(1.0) / (_2297 * _2297))), 9.9999997473787516355514526367188e-05);
                    break;
                }
                else
                {
                    if (uShapeData[0] == 3.0)
                    {
                        highp vec2 _1893 = _fragCoord - _1835;
                        highp vec2 _1896 = _1840 * vec2(0.5);
                        highp float _2355 = min(_1896.x, _1896.y);
                        highp float _2358 = min(uShapeData[5], _2355);
                        highp vec2 _2362 = abs(_1893) - _1896;
                        highp vec2 _2365 = _2362 + vec2(_2358);
                        highp float _2390 = min(uShapeData[6], _2355);
                        highp vec2 _2397 = _2362 + vec2(_2390);
                        _31900 = mix((min(max(_2365.x, _2365.y), 0.0) + length(max(_2365, vec2(0.0)))) - _2358, (min(max(_2397.x, _2397.y), 0.0) + length(max(_2397, vec2(0.0)))) - _2390, smoothstep(-2.0, 2.0, _1893.y));
                        break;
                    }
                }
            }
            _31900 = 0.0;
            break;
        } while(false);
        if (_1190 == 1)
        {
            _31973 = _31900;
            break;
        }
        highp vec2 _2423 = vec2(uShapeData[8], uShapeData[9]);
        highp vec2 _2428 = vec2(uShapeData[10], uShapeData[11]);
        highp float _31906 = 0.0;
        do
        {
            if (uShapeData[7] == 1.0)
            {
                highp vec2 _2457 = _fragCoord - _2423;
                highp vec2 _2460 = _2428 * vec2(0.5);
                highp float _31905 = 0.0;
                do
                {
                    if (uShapeData[12] == uShapeData[13])
                    {
                        highp float _2600 = min(_2460.x, _2460.y);
                        highp float _2603 = min(uShapeData[12], _2600);
                        highp float _2607 = min(_2603 * 1.52799999713897705078125, _2600);
                        highp float _2616 = log2(clamp(1.0 - (0.292893230915069580078125 * (_2603 / max(_2607, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                        highp float _2617 = (-1.0) / _2616;
                        highp vec2 _2642 = (abs(_2457) - _2460) + vec2(_2607);
                        highp vec2 _2645 = max(_2642, vec2(0.0));
                        highp float _2650 = max(_2645.x, _2645.y);
                        highp float _31904 = 0.0;
                        if (_2650 > 9.9999997473787516355514526367188e-05)
                        {
                            highp vec2 _2657 = _2645 / vec2(_2650);
                            _31904 = _2650 * exp2(((-1.0) * _2616) * log2(max(exp2(_2617 * log2(max(_2657.x, 9.9999997473787516355514526367188e-05))) + exp2(_2617 * log2(max(_2657.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                        }
                        else
                        {
                            _31904 = 0.0;
                        }
                        _31905 = (min(max(_2642.x, _2642.y), 0.0) + _31904) - _2607;
                        break;
                    }
                    highp float _2532 = min(_2460.x, _2460.y);
                    highp float _2535 = min(uShapeData[12], _2532);
                    highp float _2538 = min(uShapeData[13], _2532);
                    highp float _2542 = min(_2535 * 1.52799999713897705078125, _2532);
                    highp float _2551 = log2(clamp(1.0 - (0.292893230915069580078125 * (_2535 / max(_2542, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                    highp float _2552 = (-1.0) / _2551;
                    highp vec2 _2723 = abs(_2457) - _2460;
                    highp vec2 _2726 = _2723 + vec2(_2542);
                    highp vec2 _2729 = max(_2726, vec2(0.0));
                    highp float _2734 = max(_2729.x, _2729.y);
                    highp float _31901 = 0.0;
                    if (_2734 > 9.9999997473787516355514526367188e-05)
                    {
                        highp vec2 _2741 = _2729 / vec2(_2734);
                        _31901 = _2734 * exp2(((-1.0) * _2551) * log2(max(exp2(_2552 * log2(max(_2741.x, 9.9999997473787516355514526367188e-05))) + exp2(_2552 * log2(max(_2741.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                    }
                    else
                    {
                        _31901 = 0.0;
                    }
                    highp float _2561 = min(_2538 * 1.52799999713897705078125, _2532);
                    highp float _2570 = log2(clamp(1.0 - (0.292893230915069580078125 * (_2538 / max(_2561, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                    highp float _2571 = (-1.0) / _2570;
                    highp vec2 _2810 = _2723 + vec2(_2561);
                    highp vec2 _2813 = max(_2810, vec2(0.0));
                    highp float _2818 = max(_2813.x, _2813.y);
                    highp float _31903 = 0.0;
                    if (_2818 > 9.9999997473787516355514526367188e-05)
                    {
                        highp vec2 _2825 = _2813 / vec2(_2818);
                        _31903 = _2818 * exp2(((-1.0) * _2570) * log2(max(exp2(_2571 * log2(max(_2825.x, 9.9999997473787516355514526367188e-05))) + exp2(_2571 * log2(max(_2825.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                    }
                    else
                    {
                        _31903 = 0.0;
                    }
                    _31905 = mix((min(max(_2726.x, _2726.y), 0.0) + _31901) - _2542, (min(max(_2810.x, _2810.y), 0.0) + _31903) - _2561, smoothstep(-2.0, 2.0, _2457.y));
                    break;
                } while(false);
                _31906 = _31905;
                break;
            }
            else
            {
                if (uShapeData[7] == 2.0)
                {
                    highp vec2 _2470 = _fragCoord - _2423;
                    highp vec2 _2885 = max(_2428 * vec2(0.5), vec2(9.9999997473787516355514526367188e-05));
                    highp float _2896 = length(_2470 * (vec2(1.0) / _2885));
                    _31906 = (_2896 * (_2896 - 1.0)) / max(length(_2470 * (vec2(1.0) / (_2885 * _2885))), 9.9999997473787516355514526367188e-05);
                    break;
                }
                else
                {
                    if (uShapeData[7] == 3.0)
                    {
                        highp vec2 _2481 = _fragCoord - _2423;
                        highp vec2 _2484 = _2428 * vec2(0.5);
                        highp float _2943 = min(_2484.x, _2484.y);
                        highp float _2946 = min(uShapeData[12], _2943);
                        highp vec2 _2950 = abs(_2481) - _2484;
                        highp vec2 _2953 = _2950 + vec2(_2946);
                        highp float _2978 = min(uShapeData[13], _2943);
                        highp vec2 _2985 = _2950 + vec2(_2978);
                        _31906 = mix((min(max(_2953.x, _2953.y), 0.0) + length(max(_2953, vec2(0.0)))) - _2946, (min(max(_2985.x, _2985.y), 0.0) + length(max(_2985, vec2(0.0)))) - _2978, smoothstep(-2.0, 2.0, _2481.y));
                        break;
                    }
                }
            }
            _31906 = 0.0;
            break;
        } while(false);
        highp float _3008 = max(uOpticalProps.w - abs(_31900 - _31906), 0.0);
        highp float _3017 = max(uOpticalProps.w, 9.9999997473787516355514526367188e-06);
        highp float _3019 = min(_31900, _31906) - (((_3008 * _3008) * 0.25) / _3017);
        highp float _3029 = max(uOpticalProps.w - abs(_31906 - _31900), 0.0);
        if (_1190 == 2)
        {
            _31973 = mix(_3019, min(_31906, _31900) - (((_3029 * _3029) * 0.25) / _3017), 0.5);
            break;
        }
        highp vec2 _3053 = vec2(uShapeData[15], uShapeData[16]);
        highp vec2 _3058 = vec2(uShapeData[17], uShapeData[18]);
        highp float _31912 = 0.0;
        do
        {
            if (uShapeData[14] == 1.0)
            {
                highp vec2 _3087 = _fragCoord - _3053;
                highp vec2 _3090 = _3058 * vec2(0.5);
                highp float _31911 = 0.0;
                do
                {
                    if (uShapeData[19] == uShapeData[20])
                    {
                        highp float _3230 = min(_3090.x, _3090.y);
                        highp float _3233 = min(uShapeData[19], _3230);
                        highp float _3237 = min(_3233 * 1.52799999713897705078125, _3230);
                        highp float _3246 = log2(clamp(1.0 - (0.292893230915069580078125 * (_3233 / max(_3237, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                        highp float _3247 = (-1.0) / _3246;
                        highp vec2 _3272 = (abs(_3087) - _3090) + vec2(_3237);
                        highp vec2 _3275 = max(_3272, vec2(0.0));
                        highp float _3280 = max(_3275.x, _3275.y);
                        highp float _31910 = 0.0;
                        if (_3280 > 9.9999997473787516355514526367188e-05)
                        {
                            highp vec2 _3287 = _3275 / vec2(_3280);
                            _31910 = _3280 * exp2(((-1.0) * _3246) * log2(max(exp2(_3247 * log2(max(_3287.x, 9.9999997473787516355514526367188e-05))) + exp2(_3247 * log2(max(_3287.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                        }
                        else
                        {
                            _31910 = 0.0;
                        }
                        _31911 = (min(max(_3272.x, _3272.y), 0.0) + _31910) - _3237;
                        break;
                    }
                    highp float _3162 = min(_3090.x, _3090.y);
                    highp float _3165 = min(uShapeData[19], _3162);
                    highp float _3168 = min(uShapeData[20], _3162);
                    highp float _3172 = min(_3165 * 1.52799999713897705078125, _3162);
                    highp float _3181 = log2(clamp(1.0 - (0.292893230915069580078125 * (_3165 / max(_3172, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                    highp float _3182 = (-1.0) / _3181;
                    highp vec2 _3353 = abs(_3087) - _3090;
                    highp vec2 _3356 = _3353 + vec2(_3172);
                    highp vec2 _3359 = max(_3356, vec2(0.0));
                    highp float _3364 = max(_3359.x, _3359.y);
                    highp float _31907 = 0.0;
                    if (_3364 > 9.9999997473787516355514526367188e-05)
                    {
                        highp vec2 _3371 = _3359 / vec2(_3364);
                        _31907 = _3364 * exp2(((-1.0) * _3181) * log2(max(exp2(_3182 * log2(max(_3371.x, 9.9999997473787516355514526367188e-05))) + exp2(_3182 * log2(max(_3371.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                    }
                    else
                    {
                        _31907 = 0.0;
                    }
                    highp float _3191 = min(_3168 * 1.52799999713897705078125, _3162);
                    highp float _3200 = log2(clamp(1.0 - (0.292893230915069580078125 * (_3168 / max(_3191, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                    highp float _3201 = (-1.0) / _3200;
                    highp vec2 _3440 = _3353 + vec2(_3191);
                    highp vec2 _3443 = max(_3440, vec2(0.0));
                    highp float _3448 = max(_3443.x, _3443.y);
                    highp float _31909 = 0.0;
                    if (_3448 > 9.9999997473787516355514526367188e-05)
                    {
                        highp vec2 _3455 = _3443 / vec2(_3448);
                        _31909 = _3448 * exp2(((-1.0) * _3200) * log2(max(exp2(_3201 * log2(max(_3455.x, 9.9999997473787516355514526367188e-05))) + exp2(_3201 * log2(max(_3455.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                    }
                    else
                    {
                        _31909 = 0.0;
                    }
                    _31911 = mix((min(max(_3356.x, _3356.y), 0.0) + _31907) - _3172, (min(max(_3440.x, _3440.y), 0.0) + _31909) - _3191, smoothstep(-2.0, 2.0, _3087.y));
                    break;
                } while(false);
                _31912 = _31911;
                break;
            }
            else
            {
                if (uShapeData[14] == 2.0)
                {
                    highp vec2 _3100 = _fragCoord - _3053;
                    highp vec2 _3515 = max(_3058 * vec2(0.5), vec2(9.9999997473787516355514526367188e-05));
                    highp float _3526 = length(_3100 * (vec2(1.0) / _3515));
                    _31912 = (_3526 * (_3526 - 1.0)) / max(length(_3100 * (vec2(1.0) / (_3515 * _3515))), 9.9999997473787516355514526367188e-05);
                    break;
                }
                else
                {
                    if (uShapeData[14] == 3.0)
                    {
                        highp vec2 _3111 = _fragCoord - _3053;
                        highp vec2 _3114 = _3058 * vec2(0.5);
                        highp float _3573 = min(_3114.x, _3114.y);
                        highp float _3576 = min(uShapeData[19], _3573);
                        highp vec2 _3580 = abs(_3111) - _3114;
                        highp vec2 _3583 = _3580 + vec2(_3576);
                        highp float _3608 = min(uShapeData[20], _3573);
                        highp vec2 _3615 = _3580 + vec2(_3608);
                        _31912 = mix((min(max(_3583.x, _3583.y), 0.0) + length(max(_3583, vec2(0.0)))) - _3576, (min(max(_3615.x, _3615.y), 0.0) + length(max(_3615, vec2(0.0)))) - _3608, smoothstep(-2.0, 2.0, _3111.y));
                        break;
                    }
                }
            }
            _31912 = 0.0;
            break;
        } while(false);
        highp float _3638 = max(uOpticalProps.w - abs(_3019 - _31912), 0.0);
        highp float _3649 = min(_3019, _31912) - (((_3638 * _3638) * 0.25) / _3017);
        highp float _3659 = max(uOpticalProps.w - abs(_31912 - _31906), 0.0);
        highp float _3670 = min(_31912, _31906) - (((_3659 * _3659) * 0.25) / _3017);
        highp float _3680 = max(uOpticalProps.w - abs(_3670 - _31900), 0.0);
        if (_1190 == 3)
        {
            _31973 = mix(_3649, min(_3670, _31900) - (((_3680 * _3680) * 0.25) / _3017), 0.5);
            break;
        }
        highp vec2 _3704 = vec2(uShapeData[22], uShapeData[23]);
        highp vec2 _3709 = vec2(uShapeData[24], uShapeData[25]);
        highp float _31923 = 0.0;
        do
        {
            if (uShapeData[21] == 1.0)
            {
                highp vec2 _3738 = _fragCoord - _3704;
                highp vec2 _3741 = _3709 * vec2(0.5);
                highp float _31922 = 0.0;
                do
                {
                    if (uShapeData[26] == uShapeData[27])
                    {
                        highp float _3881 = min(_3741.x, _3741.y);
                        highp float _3884 = min(uShapeData[26], _3881);
                        highp float _3888 = min(_3884 * 1.52799999713897705078125, _3881);
                        highp float _3897 = log2(clamp(1.0 - (0.292893230915069580078125 * (_3884 / max(_3888, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                        highp float _3898 = (-1.0) / _3897;
                        highp vec2 _3923 = (abs(_3738) - _3741) + vec2(_3888);
                        highp vec2 _3926 = max(_3923, vec2(0.0));
                        highp float _3931 = max(_3926.x, _3926.y);
                        highp float _31921 = 0.0;
                        if (_3931 > 9.9999997473787516355514526367188e-05)
                        {
                            highp vec2 _3938 = _3926 / vec2(_3931);
                            _31921 = _3931 * exp2(((-1.0) * _3897) * log2(max(exp2(_3898 * log2(max(_3938.x, 9.9999997473787516355514526367188e-05))) + exp2(_3898 * log2(max(_3938.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                        }
                        else
                        {
                            _31921 = 0.0;
                        }
                        _31922 = (min(max(_3923.x, _3923.y), 0.0) + _31921) - _3888;
                        break;
                    }
                    highp float _3813 = min(_3741.x, _3741.y);
                    highp float _3816 = min(uShapeData[26], _3813);
                    highp float _3819 = min(uShapeData[27], _3813);
                    highp float _3823 = min(_3816 * 1.52799999713897705078125, _3813);
                    highp float _3832 = log2(clamp(1.0 - (0.292893230915069580078125 * (_3816 / max(_3823, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                    highp float _3833 = (-1.0) / _3832;
                    highp vec2 _4004 = abs(_3738) - _3741;
                    highp vec2 _4007 = _4004 + vec2(_3823);
                    highp vec2 _4010 = max(_4007, vec2(0.0));
                    highp float _4015 = max(_4010.x, _4010.y);
                    highp float _31918 = 0.0;
                    if (_4015 > 9.9999997473787516355514526367188e-05)
                    {
                        highp vec2 _4022 = _4010 / vec2(_4015);
                        _31918 = _4015 * exp2(((-1.0) * _3832) * log2(max(exp2(_3833 * log2(max(_4022.x, 9.9999997473787516355514526367188e-05))) + exp2(_3833 * log2(max(_4022.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                    }
                    else
                    {
                        _31918 = 0.0;
                    }
                    highp float _3842 = min(_3819 * 1.52799999713897705078125, _3813);
                    highp float _3851 = log2(clamp(1.0 - (0.292893230915069580078125 * (_3819 / max(_3842, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                    highp float _3852 = (-1.0) / _3851;
                    highp vec2 _4091 = _4004 + vec2(_3842);
                    highp vec2 _4094 = max(_4091, vec2(0.0));
                    highp float _4099 = max(_4094.x, _4094.y);
                    highp float _31920 = 0.0;
                    if (_4099 > 9.9999997473787516355514526367188e-05)
                    {
                        highp vec2 _4106 = _4094 / vec2(_4099);
                        _31920 = _4099 * exp2(((-1.0) * _3851) * log2(max(exp2(_3852 * log2(max(_4106.x, 9.9999997473787516355514526367188e-05))) + exp2(_3852 * log2(max(_4106.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                    }
                    else
                    {
                        _31920 = 0.0;
                    }
                    _31922 = mix((min(max(_4007.x, _4007.y), 0.0) + _31918) - _3823, (min(max(_4091.x, _4091.y), 0.0) + _31920) - _3842, smoothstep(-2.0, 2.0, _3738.y));
                    break;
                } while(false);
                _31923 = _31922;
                break;
            }
            else
            {
                if (uShapeData[21] == 2.0)
                {
                    highp vec2 _3751 = _fragCoord - _3704;
                    highp vec2 _4166 = max(_3709 * vec2(0.5), vec2(9.9999997473787516355514526367188e-05));
                    highp float _4177 = length(_3751 * (vec2(1.0) / _4166));
                    _31923 = (_4177 * (_4177 - 1.0)) / max(length(_3751 * (vec2(1.0) / (_4166 * _4166))), 9.9999997473787516355514526367188e-05);
                    break;
                }
                else
                {
                    if (uShapeData[21] == 3.0)
                    {
                        highp vec2 _3762 = _fragCoord - _3704;
                        highp vec2 _3765 = _3709 * vec2(0.5);
                        highp float _4224 = min(_3765.x, _3765.y);
                        highp float _4227 = min(uShapeData[26], _4224);
                        highp vec2 _4231 = abs(_3762) - _3765;
                        highp vec2 _4234 = _4231 + vec2(_4227);
                        highp float _4259 = min(uShapeData[27], _4224);
                        highp vec2 _4266 = _4231 + vec2(_4259);
                        _31923 = mix((min(max(_4234.x, _4234.y), 0.0) + length(max(_4234, vec2(0.0)))) - _4227, (min(max(_4266.x, _4266.y), 0.0) + length(max(_4266, vec2(0.0)))) - _4259, smoothstep(-2.0, 2.0, _3762.y));
                        break;
                    }
                }
            }
            _31923 = 0.0;
            break;
        } while(false);
        highp float _4289 = max(uOpticalProps.w - abs(_3649 - _31923), 0.0);
        highp float _4300 = min(_3649, _31923) - (((_4289 * _4289) * 0.25) / _3017);
        highp float _4310 = max(uOpticalProps.w - abs(_31923 - _31912), 0.0);
        highp float _4321 = min(_31923, _31912) - (((_4310 * _4310) * 0.25) / _3017);
        highp float _4331 = max(uOpticalProps.w - abs(_4321 - _31906), 0.0);
        highp float _4342 = min(_4321, _31906) - (((_4331 * _4331) * 0.25) / _3017);
        highp float _4352 = max(uOpticalProps.w - abs(_4342 - _31900), 0.0);
        if (_1190 == 4)
        {
            _31973 = mix(_4300, min(_4342, _31900) - (((_4352 * _4352) * 0.25) / _3017), 0.5);
            break;
        }
        highp vec2 _4376 = vec2(uShapeData[29], uShapeData[30]);
        highp vec2 _4381 = vec2(uShapeData[31], uShapeData[32]);
        highp float _31934 = 0.0;
        do
        {
            if (uShapeData[28] == 1.0)
            {
                highp vec2 _4410 = _fragCoord - _4376;
                highp vec2 _4413 = _4381 * vec2(0.5);
                highp float _31933 = 0.0;
                do
                {
                    if (uShapeData[33] == uShapeData[34])
                    {
                        highp float _4553 = min(_4413.x, _4413.y);
                        highp float _4556 = min(uShapeData[33], _4553);
                        highp float _4560 = min(_4556 * 1.52799999713897705078125, _4553);
                        highp float _4569 = log2(clamp(1.0 - (0.292893230915069580078125 * (_4556 / max(_4560, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                        highp float _4570 = (-1.0) / _4569;
                        highp vec2 _4595 = (abs(_4410) - _4413) + vec2(_4560);
                        highp vec2 _4598 = max(_4595, vec2(0.0));
                        highp float _4603 = max(_4598.x, _4598.y);
                        highp float _31932 = 0.0;
                        if (_4603 > 9.9999997473787516355514526367188e-05)
                        {
                            highp vec2 _4610 = _4598 / vec2(_4603);
                            _31932 = _4603 * exp2(((-1.0) * _4569) * log2(max(exp2(_4570 * log2(max(_4610.x, 9.9999997473787516355514526367188e-05))) + exp2(_4570 * log2(max(_4610.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                        }
                        else
                        {
                            _31932 = 0.0;
                        }
                        _31933 = (min(max(_4595.x, _4595.y), 0.0) + _31932) - _4560;
                        break;
                    }
                    highp float _4485 = min(_4413.x, _4413.y);
                    highp float _4488 = min(uShapeData[33], _4485);
                    highp float _4491 = min(uShapeData[34], _4485);
                    highp float _4495 = min(_4488 * 1.52799999713897705078125, _4485);
                    highp float _4504 = log2(clamp(1.0 - (0.292893230915069580078125 * (_4488 / max(_4495, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                    highp float _4505 = (-1.0) / _4504;
                    highp vec2 _4676 = abs(_4410) - _4413;
                    highp vec2 _4679 = _4676 + vec2(_4495);
                    highp vec2 _4682 = max(_4679, vec2(0.0));
                    highp float _4687 = max(_4682.x, _4682.y);
                    highp float _31929 = 0.0;
                    if (_4687 > 9.9999997473787516355514526367188e-05)
                    {
                        highp vec2 _4694 = _4682 / vec2(_4687);
                        _31929 = _4687 * exp2(((-1.0) * _4504) * log2(max(exp2(_4505 * log2(max(_4694.x, 9.9999997473787516355514526367188e-05))) + exp2(_4505 * log2(max(_4694.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                    }
                    else
                    {
                        _31929 = 0.0;
                    }
                    highp float _4514 = min(_4491 * 1.52799999713897705078125, _4485);
                    highp float _4523 = log2(clamp(1.0 - (0.292893230915069580078125 * (_4491 / max(_4514, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                    highp float _4524 = (-1.0) / _4523;
                    highp vec2 _4763 = _4676 + vec2(_4514);
                    highp vec2 _4766 = max(_4763, vec2(0.0));
                    highp float _4771 = max(_4766.x, _4766.y);
                    highp float _31931 = 0.0;
                    if (_4771 > 9.9999997473787516355514526367188e-05)
                    {
                        highp vec2 _4778 = _4766 / vec2(_4771);
                        _31931 = _4771 * exp2(((-1.0) * _4523) * log2(max(exp2(_4524 * log2(max(_4778.x, 9.9999997473787516355514526367188e-05))) + exp2(_4524 * log2(max(_4778.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                    }
                    else
                    {
                        _31931 = 0.0;
                    }
                    _31933 = mix((min(max(_4679.x, _4679.y), 0.0) + _31929) - _4495, (min(max(_4763.x, _4763.y), 0.0) + _31931) - _4514, smoothstep(-2.0, 2.0, _4410.y));
                    break;
                } while(false);
                _31934 = _31933;
                break;
            }
            else
            {
                if (uShapeData[28] == 2.0)
                {
                    highp vec2 _4423 = _fragCoord - _4376;
                    highp vec2 _4838 = max(_4381 * vec2(0.5), vec2(9.9999997473787516355514526367188e-05));
                    highp float _4849 = length(_4423 * (vec2(1.0) / _4838));
                    _31934 = (_4849 * (_4849 - 1.0)) / max(length(_4423 * (vec2(1.0) / (_4838 * _4838))), 9.9999997473787516355514526367188e-05);
                    break;
                }
                else
                {
                    if (uShapeData[28] == 3.0)
                    {
                        highp vec2 _4434 = _fragCoord - _4376;
                        highp vec2 _4437 = _4381 * vec2(0.5);
                        highp float _4896 = min(_4437.x, _4437.y);
                        highp float _4899 = min(uShapeData[33], _4896);
                        highp vec2 _4903 = abs(_4434) - _4437;
                        highp vec2 _4906 = _4903 + vec2(_4899);
                        highp float _4931 = min(uShapeData[34], _4896);
                        highp vec2 _4938 = _4903 + vec2(_4931);
                        _31934 = mix((min(max(_4906.x, _4906.y), 0.0) + length(max(_4906, vec2(0.0)))) - _4899, (min(max(_4938.x, _4938.y), 0.0) + length(max(_4938, vec2(0.0)))) - _4931, smoothstep(-2.0, 2.0, _4434.y));
                        break;
                    }
                }
            }
            _31934 = 0.0;
            break;
        } while(false);
        highp float _4961 = max(uOpticalProps.w - abs(_4300 - _31934), 0.0);
        highp float _4972 = min(_4300, _31934) - (((_4961 * _4961) * 0.25) / _3017);
        highp float _4982 = max(uOpticalProps.w - abs(_31934 - _31923), 0.0);
        highp float _4993 = min(_31934, _31923) - (((_4982 * _4982) * 0.25) / _3017);
        highp float _5003 = max(uOpticalProps.w - abs(_4993 - _31912), 0.0);
        highp float _5014 = min(_4993, _31912) - (((_5003 * _5003) * 0.25) / _3017);
        highp float _5024 = max(uOpticalProps.w - abs(_5014 - _31906), 0.0);
        highp float _5035 = min(_5014, _31906) - (((_5024 * _5024) * 0.25) / _3017);
        highp float _5045 = max(uOpticalProps.w - abs(_5035 - _31900), 0.0);
        if (_1190 == 5)
        {
            _31973 = mix(_4972, min(_5035, _31900) - (((_5045 * _5045) * 0.25) / _3017), 0.5);
            break;
        }
        highp vec2 _5069 = vec2(uShapeData[36], uShapeData[37]);
        highp vec2 _5074 = vec2(uShapeData[38], uShapeData[39]);
        highp float _31945 = 0.0;
        do
        {
            if (uShapeData[35] == 1.0)
            {
                highp vec2 _5103 = _fragCoord - _5069;
                highp vec2 _5106 = _5074 * vec2(0.5);
                highp float _31944 = 0.0;
                do
                {
                    if (uShapeData[40] == uShapeData[41])
                    {
                        highp float _5246 = min(_5106.x, _5106.y);
                        highp float _5249 = min(uShapeData[40], _5246);
                        highp float _5253 = min(_5249 * 1.52799999713897705078125, _5246);
                        highp float _5262 = log2(clamp(1.0 - (0.292893230915069580078125 * (_5249 / max(_5253, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                        highp float _5263 = (-1.0) / _5262;
                        highp vec2 _5288 = (abs(_5103) - _5106) + vec2(_5253);
                        highp vec2 _5291 = max(_5288, vec2(0.0));
                        highp float _5296 = max(_5291.x, _5291.y);
                        highp float _31943 = 0.0;
                        if (_5296 > 9.9999997473787516355514526367188e-05)
                        {
                            highp vec2 _5303 = _5291 / vec2(_5296);
                            _31943 = _5296 * exp2(((-1.0) * _5262) * log2(max(exp2(_5263 * log2(max(_5303.x, 9.9999997473787516355514526367188e-05))) + exp2(_5263 * log2(max(_5303.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                        }
                        else
                        {
                            _31943 = 0.0;
                        }
                        _31944 = (min(max(_5288.x, _5288.y), 0.0) + _31943) - _5253;
                        break;
                    }
                    highp float _5178 = min(_5106.x, _5106.y);
                    highp float _5181 = min(uShapeData[40], _5178);
                    highp float _5184 = min(uShapeData[41], _5178);
                    highp float _5188 = min(_5181 * 1.52799999713897705078125, _5178);
                    highp float _5197 = log2(clamp(1.0 - (0.292893230915069580078125 * (_5181 / max(_5188, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                    highp float _5198 = (-1.0) / _5197;
                    highp vec2 _5369 = abs(_5103) - _5106;
                    highp vec2 _5372 = _5369 + vec2(_5188);
                    highp vec2 _5375 = max(_5372, vec2(0.0));
                    highp float _5380 = max(_5375.x, _5375.y);
                    highp float _31940 = 0.0;
                    if (_5380 > 9.9999997473787516355514526367188e-05)
                    {
                        highp vec2 _5387 = _5375 / vec2(_5380);
                        _31940 = _5380 * exp2(((-1.0) * _5197) * log2(max(exp2(_5198 * log2(max(_5387.x, 9.9999997473787516355514526367188e-05))) + exp2(_5198 * log2(max(_5387.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                    }
                    else
                    {
                        _31940 = 0.0;
                    }
                    highp float _5207 = min(_5184 * 1.52799999713897705078125, _5178);
                    highp float _5216 = log2(clamp(1.0 - (0.292893230915069580078125 * (_5184 / max(_5207, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                    highp float _5217 = (-1.0) / _5216;
                    highp vec2 _5456 = _5369 + vec2(_5207);
                    highp vec2 _5459 = max(_5456, vec2(0.0));
                    highp float _5464 = max(_5459.x, _5459.y);
                    highp float _31942 = 0.0;
                    if (_5464 > 9.9999997473787516355514526367188e-05)
                    {
                        highp vec2 _5471 = _5459 / vec2(_5464);
                        _31942 = _5464 * exp2(((-1.0) * _5216) * log2(max(exp2(_5217 * log2(max(_5471.x, 9.9999997473787516355514526367188e-05))) + exp2(_5217 * log2(max(_5471.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                    }
                    else
                    {
                        _31942 = 0.0;
                    }
                    _31944 = mix((min(max(_5372.x, _5372.y), 0.0) + _31940) - _5188, (min(max(_5456.x, _5456.y), 0.0) + _31942) - _5207, smoothstep(-2.0, 2.0, _5103.y));
                    break;
                } while(false);
                _31945 = _31944;
                break;
            }
            else
            {
                if (uShapeData[35] == 2.0)
                {
                    highp vec2 _5116 = _fragCoord - _5069;
                    highp vec2 _5531 = max(_5074 * vec2(0.5), vec2(9.9999997473787516355514526367188e-05));
                    highp float _5542 = length(_5116 * (vec2(1.0) / _5531));
                    _31945 = (_5542 * (_5542 - 1.0)) / max(length(_5116 * (vec2(1.0) / (_5531 * _5531))), 9.9999997473787516355514526367188e-05);
                    break;
                }
                else
                {
                    if (uShapeData[35] == 3.0)
                    {
                        highp vec2 _5127 = _fragCoord - _5069;
                        highp vec2 _5130 = _5074 * vec2(0.5);
                        highp float _5589 = min(_5130.x, _5130.y);
                        highp float _5592 = min(uShapeData[40], _5589);
                        highp vec2 _5596 = abs(_5127) - _5130;
                        highp vec2 _5599 = _5596 + vec2(_5592);
                        highp float _5624 = min(uShapeData[41], _5589);
                        highp vec2 _5631 = _5596 + vec2(_5624);
                        _31945 = mix((min(max(_5599.x, _5599.y), 0.0) + length(max(_5599, vec2(0.0)))) - _5592, (min(max(_5631.x, _5631.y), 0.0) + length(max(_5631, vec2(0.0)))) - _5624, smoothstep(-2.0, 2.0, _5127.y));
                        break;
                    }
                }
            }
            _31945 = 0.0;
            break;
        } while(false);
        highp float _5654 = max(uOpticalProps.w - abs(_4972 - _31945), 0.0);
        highp float _5665 = min(_4972, _31945) - (((_5654 * _5654) * 0.25) / _3017);
        highp float _5675 = max(uOpticalProps.w - abs(_31945 - _31934), 0.0);
        highp float _5686 = min(_31945, _31934) - (((_5675 * _5675) * 0.25) / _3017);
        highp float _5696 = max(uOpticalProps.w - abs(_5686 - _31923), 0.0);
        highp float _5707 = min(_5686, _31923) - (((_5696 * _5696) * 0.25) / _3017);
        highp float _5717 = max(uOpticalProps.w - abs(_5707 - _31912), 0.0);
        highp float _5728 = min(_5707, _31912) - (((_5717 * _5717) * 0.25) / _3017);
        highp float _5738 = max(uOpticalProps.w - abs(_5728 - _31906), 0.0);
        highp float _5749 = min(_5728, _31906) - (((_5738 * _5738) * 0.25) / _3017);
        highp float _5759 = max(uOpticalProps.w - abs(_5749 - _31900), 0.0);
        if (_1190 == 6)
        {
            _31973 = mix(_5665, min(_5749, _31900) - (((_5759 * _5759) * 0.25) / _3017), 0.5);
            break;
        }
        highp vec2 _5783 = vec2(uShapeData[43], uShapeData[44]);
        highp vec2 _5788 = vec2(uShapeData[45], uShapeData[46]);
        highp float _31956 = 0.0;
        do
        {
            if (uShapeData[42] == 1.0)
            {
                highp vec2 _5817 = _fragCoord - _5783;
                highp vec2 _5820 = _5788 * vec2(0.5);
                highp float _31955 = 0.0;
                do
                {
                    if (uShapeData[47] == uShapeData[48])
                    {
                        highp float _5960 = min(_5820.x, _5820.y);
                        highp float _5963 = min(uShapeData[47], _5960);
                        highp float _5967 = min(_5963 * 1.52799999713897705078125, _5960);
                        highp float _5976 = log2(clamp(1.0 - (0.292893230915069580078125 * (_5963 / max(_5967, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                        highp float _5977 = (-1.0) / _5976;
                        highp vec2 _6002 = (abs(_5817) - _5820) + vec2(_5967);
                        highp vec2 _6005 = max(_6002, vec2(0.0));
                        highp float _6010 = max(_6005.x, _6005.y);
                        highp float _31954 = 0.0;
                        if (_6010 > 9.9999997473787516355514526367188e-05)
                        {
                            highp vec2 _6017 = _6005 / vec2(_6010);
                            _31954 = _6010 * exp2(((-1.0) * _5976) * log2(max(exp2(_5977 * log2(max(_6017.x, 9.9999997473787516355514526367188e-05))) + exp2(_5977 * log2(max(_6017.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                        }
                        else
                        {
                            _31954 = 0.0;
                        }
                        _31955 = (min(max(_6002.x, _6002.y), 0.0) + _31954) - _5967;
                        break;
                    }
                    highp float _5892 = min(_5820.x, _5820.y);
                    highp float _5895 = min(uShapeData[47], _5892);
                    highp float _5898 = min(uShapeData[48], _5892);
                    highp float _5902 = min(_5895 * 1.52799999713897705078125, _5892);
                    highp float _5911 = log2(clamp(1.0 - (0.292893230915069580078125 * (_5895 / max(_5902, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                    highp float _5912 = (-1.0) / _5911;
                    highp vec2 _6083 = abs(_5817) - _5820;
                    highp vec2 _6086 = _6083 + vec2(_5902);
                    highp vec2 _6089 = max(_6086, vec2(0.0));
                    highp float _6094 = max(_6089.x, _6089.y);
                    highp float _31951 = 0.0;
                    if (_6094 > 9.9999997473787516355514526367188e-05)
                    {
                        highp vec2 _6101 = _6089 / vec2(_6094);
                        _31951 = _6094 * exp2(((-1.0) * _5911) * log2(max(exp2(_5912 * log2(max(_6101.x, 9.9999997473787516355514526367188e-05))) + exp2(_5912 * log2(max(_6101.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                    }
                    else
                    {
                        _31951 = 0.0;
                    }
                    highp float _5921 = min(_5898 * 1.52799999713897705078125, _5892);
                    highp float _5930 = log2(clamp(1.0 - (0.292893230915069580078125 * (_5898 / max(_5921, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                    highp float _5931 = (-1.0) / _5930;
                    highp vec2 _6170 = _6083 + vec2(_5921);
                    highp vec2 _6173 = max(_6170, vec2(0.0));
                    highp float _6178 = max(_6173.x, _6173.y);
                    highp float _31953 = 0.0;
                    if (_6178 > 9.9999997473787516355514526367188e-05)
                    {
                        highp vec2 _6185 = _6173 / vec2(_6178);
                        _31953 = _6178 * exp2(((-1.0) * _5930) * log2(max(exp2(_5931 * log2(max(_6185.x, 9.9999997473787516355514526367188e-05))) + exp2(_5931 * log2(max(_6185.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                    }
                    else
                    {
                        _31953 = 0.0;
                    }
                    _31955 = mix((min(max(_6086.x, _6086.y), 0.0) + _31951) - _5902, (min(max(_6170.x, _6170.y), 0.0) + _31953) - _5921, smoothstep(-2.0, 2.0, _5817.y));
                    break;
                } while(false);
                _31956 = _31955;
                break;
            }
            else
            {
                if (uShapeData[42] == 2.0)
                {
                    highp vec2 _5830 = _fragCoord - _5783;
                    highp vec2 _6245 = max(_5788 * vec2(0.5), vec2(9.9999997473787516355514526367188e-05));
                    highp float _6256 = length(_5830 * (vec2(1.0) / _6245));
                    _31956 = (_6256 * (_6256 - 1.0)) / max(length(_5830 * (vec2(1.0) / (_6245 * _6245))), 9.9999997473787516355514526367188e-05);
                    break;
                }
                else
                {
                    if (uShapeData[42] == 3.0)
                    {
                        highp vec2 _5841 = _fragCoord - _5783;
                        highp vec2 _5844 = _5788 * vec2(0.5);
                        highp float _6303 = min(_5844.x, _5844.y);
                        highp float _6306 = min(uShapeData[47], _6303);
                        highp vec2 _6310 = abs(_5841) - _5844;
                        highp vec2 _6313 = _6310 + vec2(_6306);
                        highp float _6338 = min(uShapeData[48], _6303);
                        highp vec2 _6345 = _6310 + vec2(_6338);
                        _31956 = mix((min(max(_6313.x, _6313.y), 0.0) + length(max(_6313, vec2(0.0)))) - _6306, (min(max(_6345.x, _6345.y), 0.0) + length(max(_6345, vec2(0.0)))) - _6338, smoothstep(-2.0, 2.0, _5841.y));
                        break;
                    }
                }
            }
            _31956 = 0.0;
            break;
        } while(false);
        highp float _6368 = max(uOpticalProps.w - abs(_5665 - _31956), 0.0);
        highp float _6379 = min(_5665, _31956) - (((_6368 * _6368) * 0.25) / _3017);
        highp float _6389 = max(uOpticalProps.w - abs(_31956 - _31945), 0.0);
        highp float _6400 = min(_31956, _31945) - (((_6389 * _6389) * 0.25) / _3017);
        highp float _6410 = max(uOpticalProps.w - abs(_6400 - _31934), 0.0);
        highp float _6421 = min(_6400, _31934) - (((_6410 * _6410) * 0.25) / _3017);
        highp float _6431 = max(uOpticalProps.w - abs(_6421 - _31923), 0.0);
        highp float _6442 = min(_6421, _31923) - (((_6431 * _6431) * 0.25) / _3017);
        highp float _6452 = max(uOpticalProps.w - abs(_6442 - _31912), 0.0);
        highp float _6463 = min(_6442, _31912) - (((_6452 * _6452) * 0.25) / _3017);
        highp float _6473 = max(uOpticalProps.w - abs(_6463 - _31906), 0.0);
        highp float _6484 = min(_6463, _31906) - (((_6473 * _6473) * 0.25) / _3017);
        highp float _6494 = max(uOpticalProps.w - abs(_6484 - _31900), 0.0);
        if (_1190 == 7)
        {
            _31973 = mix(_6379, min(_6484, _31900) - (((_6494 * _6494) * 0.25) / _3017), 0.5);
            break;
        }
        highp vec2 _6518 = vec2(uShapeData[50], uShapeData[51]);
        highp vec2 _6523 = vec2(uShapeData[52], uShapeData[53]);
        highp float _31967 = 0.0;
        do
        {
            if (uShapeData[49] == 1.0)
            {
                highp vec2 _6552 = _fragCoord - _6518;
                highp vec2 _6555 = _6523 * vec2(0.5);
                highp float _31966 = 0.0;
                do
                {
                    if (uShapeData[54] == uShapeData[55])
                    {
                        highp float _6695 = min(_6555.x, _6555.y);
                        highp float _6698 = min(uShapeData[54], _6695);
                        highp float _6702 = min(_6698 * 1.52799999713897705078125, _6695);
                        highp float _6711 = log2(clamp(1.0 - (0.292893230915069580078125 * (_6698 / max(_6702, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                        highp float _6712 = (-1.0) / _6711;
                        highp vec2 _6737 = (abs(_6552) - _6555) + vec2(_6702);
                        highp vec2 _6740 = max(_6737, vec2(0.0));
                        highp float _6745 = max(_6740.x, _6740.y);
                        highp float _31965 = 0.0;
                        if (_6745 > 9.9999997473787516355514526367188e-05)
                        {
                            highp vec2 _6752 = _6740 / vec2(_6745);
                            _31965 = _6745 * exp2(((-1.0) * _6711) * log2(max(exp2(_6712 * log2(max(_6752.x, 9.9999997473787516355514526367188e-05))) + exp2(_6712 * log2(max(_6752.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                        }
                        else
                        {
                            _31965 = 0.0;
                        }
                        _31966 = (min(max(_6737.x, _6737.y), 0.0) + _31965) - _6702;
                        break;
                    }
                    highp float _6627 = min(_6555.x, _6555.y);
                    highp float _6630 = min(uShapeData[54], _6627);
                    highp float _6633 = min(uShapeData[55], _6627);
                    highp float _6637 = min(_6630 * 1.52799999713897705078125, _6627);
                    highp float _6646 = log2(clamp(1.0 - (0.292893230915069580078125 * (_6630 / max(_6637, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                    highp float _6647 = (-1.0) / _6646;
                    highp vec2 _6818 = abs(_6552) - _6555;
                    highp vec2 _6821 = _6818 + vec2(_6637);
                    highp vec2 _6824 = max(_6821, vec2(0.0));
                    highp float _6829 = max(_6824.x, _6824.y);
                    highp float _31962 = 0.0;
                    if (_6829 > 9.9999997473787516355514526367188e-05)
                    {
                        highp vec2 _6836 = _6824 / vec2(_6829);
                        _31962 = _6829 * exp2(((-1.0) * _6646) * log2(max(exp2(_6647 * log2(max(_6836.x, 9.9999997473787516355514526367188e-05))) + exp2(_6647 * log2(max(_6836.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                    }
                    else
                    {
                        _31962 = 0.0;
                    }
                    highp float _6656 = min(_6633 * 1.52799999713897705078125, _6627);
                    highp float _6665 = log2(clamp(1.0 - (0.292893230915069580078125 * (_6633 / max(_6656, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                    highp float _6666 = (-1.0) / _6665;
                    highp vec2 _6905 = _6818 + vec2(_6656);
                    highp vec2 _6908 = max(_6905, vec2(0.0));
                    highp float _6913 = max(_6908.x, _6908.y);
                    highp float _31964 = 0.0;
                    if (_6913 > 9.9999997473787516355514526367188e-05)
                    {
                        highp vec2 _6920 = _6908 / vec2(_6913);
                        _31964 = _6913 * exp2(((-1.0) * _6665) * log2(max(exp2(_6666 * log2(max(_6920.x, 9.9999997473787516355514526367188e-05))) + exp2(_6666 * log2(max(_6920.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                    }
                    else
                    {
                        _31964 = 0.0;
                    }
                    _31966 = mix((min(max(_6821.x, _6821.y), 0.0) + _31962) - _6637, (min(max(_6905.x, _6905.y), 0.0) + _31964) - _6656, smoothstep(-2.0, 2.0, _6552.y));
                    break;
                } while(false);
                _31967 = _31966;
                break;
            }
            else
            {
                if (uShapeData[49] == 2.0)
                {
                    highp vec2 _6565 = _fragCoord - _6518;
                    highp vec2 _6980 = max(_6523 * vec2(0.5), vec2(9.9999997473787516355514526367188e-05));
                    highp float _6991 = length(_6565 * (vec2(1.0) / _6980));
                    _31967 = (_6991 * (_6991 - 1.0)) / max(length(_6565 * (vec2(1.0) / (_6980 * _6980))), 9.9999997473787516355514526367188e-05);
                    break;
                }
                else
                {
                    if (uShapeData[49] == 3.0)
                    {
                        highp vec2 _6576 = _fragCoord - _6518;
                        highp vec2 _6579 = _6523 * vec2(0.5);
                        highp float _7038 = min(_6579.x, _6579.y);
                        highp float _7041 = min(uShapeData[54], _7038);
                        highp vec2 _7045 = abs(_6576) - _6579;
                        highp vec2 _7048 = _7045 + vec2(_7041);
                        highp float _7073 = min(uShapeData[55], _7038);
                        highp vec2 _7080 = _7045 + vec2(_7073);
                        _31967 = mix((min(max(_7048.x, _7048.y), 0.0) + length(max(_7048, vec2(0.0)))) - _7041, (min(max(_7080.x, _7080.y), 0.0) + length(max(_7080, vec2(0.0)))) - _7073, smoothstep(-2.0, 2.0, _6576.y));
                        break;
                    }
                }
            }
            _31967 = 0.0;
            break;
        } while(false);
        highp float _7103 = max(uOpticalProps.w - abs(_6379 - _31967), 0.0);
        highp float _7114 = min(_6379, _31967) - (((_7103 * _7103) * 0.25) / _3017);
        highp float _7124 = max(uOpticalProps.w - abs(_31967 - _31956), 0.0);
        highp float _7135 = min(_31967, _31956) - (((_7124 * _7124) * 0.25) / _3017);
        highp float _7145 = max(uOpticalProps.w - abs(_7135 - _31945), 0.0);
        highp float _7156 = min(_7135, _31945) - (((_7145 * _7145) * 0.25) / _3017);
        highp float _7166 = max(uOpticalProps.w - abs(_7156 - _31934), 0.0);
        highp float _7177 = min(_7156, _31934) - (((_7166 * _7166) * 0.25) / _3017);
        highp float _7187 = max(uOpticalProps.w - abs(_7177 - _31923), 0.0);
        highp float _7198 = min(_7177, _31923) - (((_7187 * _7187) * 0.25) / _3017);
        highp float _7208 = max(uOpticalProps.w - abs(_7198 - _31912), 0.0);
        highp float _7219 = min(_7198, _31912) - (((_7208 * _7208) * 0.25) / _3017);
        highp float _7229 = max(uOpticalProps.w - abs(_7219 - _31906), 0.0);
        highp float _7240 = min(_7219, _31906) - (((_7229 * _7229) * 0.25) / _3017);
        highp float _7250 = max(uOpticalProps.w - abs(_7240 - _31900), 0.0);
        highp float _7261 = min(_7240, _31900) - (((_7250 * _7250) * 0.25) / _3017);
        if (_1190 == 8)
        {
            _31973 = mix(_7114, _7261, 0.5);
            break;
        }
        _31973 = mix(_7114, _7261, 0.5);
        break;
    } while(false);
    highp float _1199 = uShapeSettings.y * 0.3333333432674407958984375;
    highp vec2 _1203 = vec2(_1199, 0.0);
    highp vec2 _1204 = _fragCoord + _1203;
    highp float _32052 = 0.0;
    do
    {
        if (_1605)
        {
            _32052 = 1000000000.0;
            break;
        }
        highp vec2 _7642 = vec2(uShapeData[1], uShapeData[2]);
        highp vec2 _7647 = vec2(uShapeData[3], uShapeData[4]);
        highp float _31979 = 0.0;
        do
        {
            if (uShapeData[0] == 1.0)
            {
                highp vec2 _7676 = _1204 - _7642;
                highp vec2 _7679 = _7647 * vec2(0.5);
                highp float _31978 = 0.0;
                do
                {
                    if (uShapeData[5] == uShapeData[6])
                    {
                        highp float _7819 = min(_7679.x, _7679.y);
                        highp float _7822 = min(uShapeData[5], _7819);
                        highp float _7826 = min(_7822 * 1.52799999713897705078125, _7819);
                        highp float _7835 = log2(clamp(1.0 - (0.292893230915069580078125 * (_7822 / max(_7826, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                        highp float _7836 = (-1.0) / _7835;
                        highp vec2 _7861 = (abs(_7676) - _7679) + vec2(_7826);
                        highp vec2 _7864 = max(_7861, vec2(0.0));
                        highp float _7869 = max(_7864.x, _7864.y);
                        highp float _31977 = 0.0;
                        if (_7869 > 9.9999997473787516355514526367188e-05)
                        {
                            highp vec2 _7876 = _7864 / vec2(_7869);
                            _31977 = _7869 * exp2(((-1.0) * _7835) * log2(max(exp2(_7836 * log2(max(_7876.x, 9.9999997473787516355514526367188e-05))) + exp2(_7836 * log2(max(_7876.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                        }
                        else
                        {
                            _31977 = 0.0;
                        }
                        _31978 = (min(max(_7861.x, _7861.y), 0.0) + _31977) - _7826;
                        break;
                    }
                    highp float _7751 = min(_7679.x, _7679.y);
                    highp float _7754 = min(uShapeData[5], _7751);
                    highp float _7757 = min(uShapeData[6], _7751);
                    highp float _7761 = min(_7754 * 1.52799999713897705078125, _7751);
                    highp float _7770 = log2(clamp(1.0 - (0.292893230915069580078125 * (_7754 / max(_7761, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                    highp float _7771 = (-1.0) / _7770;
                    highp vec2 _7942 = abs(_7676) - _7679;
                    highp vec2 _7945 = _7942 + vec2(_7761);
                    highp vec2 _7948 = max(_7945, vec2(0.0));
                    highp float _7953 = max(_7948.x, _7948.y);
                    highp float _31974 = 0.0;
                    if (_7953 > 9.9999997473787516355514526367188e-05)
                    {
                        highp vec2 _7960 = _7948 / vec2(_7953);
                        _31974 = _7953 * exp2(((-1.0) * _7770) * log2(max(exp2(_7771 * log2(max(_7960.x, 9.9999997473787516355514526367188e-05))) + exp2(_7771 * log2(max(_7960.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                    }
                    else
                    {
                        _31974 = 0.0;
                    }
                    highp float _7780 = min(_7757 * 1.52799999713897705078125, _7751);
                    highp float _7789 = log2(clamp(1.0 - (0.292893230915069580078125 * (_7757 / max(_7780, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                    highp float _7790 = (-1.0) / _7789;
                    highp vec2 _8029 = _7942 + vec2(_7780);
                    highp vec2 _8032 = max(_8029, vec2(0.0));
                    highp float _8037 = max(_8032.x, _8032.y);
                    highp float _31976 = 0.0;
                    if (_8037 > 9.9999997473787516355514526367188e-05)
                    {
                        highp vec2 _8044 = _8032 / vec2(_8037);
                        _31976 = _8037 * exp2(((-1.0) * _7789) * log2(max(exp2(_7790 * log2(max(_8044.x, 9.9999997473787516355514526367188e-05))) + exp2(_7790 * log2(max(_8044.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                    }
                    else
                    {
                        _31976 = 0.0;
                    }
                    _31978 = mix((min(max(_7945.x, _7945.y), 0.0) + _31974) - _7761, (min(max(_8029.x, _8029.y), 0.0) + _31976) - _7780, smoothstep(-2.0, 2.0, _7676.y));
                    break;
                } while(false);
                _31979 = _31978;
                break;
            }
            else
            {
                if (uShapeData[0] == 2.0)
                {
                    highp vec2 _7689 = _1204 - _7642;
                    highp vec2 _8104 = max(_7647 * vec2(0.5), vec2(9.9999997473787516355514526367188e-05));
                    highp float _8115 = length(_7689 * (vec2(1.0) / _8104));
                    _31979 = (_8115 * (_8115 - 1.0)) / max(length(_7689 * (vec2(1.0) / (_8104 * _8104))), 9.9999997473787516355514526367188e-05);
                    break;
                }
                else
                {
                    if (uShapeData[0] == 3.0)
                    {
                        highp vec2 _7700 = _1204 - _7642;
                        highp vec2 _7703 = _7647 * vec2(0.5);
                        highp float _8162 = min(_7703.x, _7703.y);
                        highp float _8165 = min(uShapeData[5], _8162);
                        highp vec2 _8169 = abs(_7700) - _7703;
                        highp vec2 _8172 = _8169 + vec2(_8165);
                        highp float _8197 = min(uShapeData[6], _8162);
                        highp vec2 _8204 = _8169 + vec2(_8197);
                        _31979 = mix((min(max(_8172.x, _8172.y), 0.0) + length(max(_8172, vec2(0.0)))) - _8165, (min(max(_8204.x, _8204.y), 0.0) + length(max(_8204, vec2(0.0)))) - _8197, smoothstep(-2.0, 2.0, _7700.y));
                        break;
                    }
                }
            }
            _31979 = 0.0;
            break;
        } while(false);
        if (_1190 == 1)
        {
            _32052 = _31979;
            break;
        }
        highp vec2 _8230 = vec2(uShapeData[8], uShapeData[9]);
        highp vec2 _8235 = vec2(uShapeData[10], uShapeData[11]);
        highp float _31985 = 0.0;
        do
        {
            if (uShapeData[7] == 1.0)
            {
                highp vec2 _8264 = _1204 - _8230;
                highp vec2 _8267 = _8235 * vec2(0.5);
                highp float _31984 = 0.0;
                do
                {
                    if (uShapeData[12] == uShapeData[13])
                    {
                        highp float _8407 = min(_8267.x, _8267.y);
                        highp float _8410 = min(uShapeData[12], _8407);
                        highp float _8414 = min(_8410 * 1.52799999713897705078125, _8407);
                        highp float _8423 = log2(clamp(1.0 - (0.292893230915069580078125 * (_8410 / max(_8414, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                        highp float _8424 = (-1.0) / _8423;
                        highp vec2 _8449 = (abs(_8264) - _8267) + vec2(_8414);
                        highp vec2 _8452 = max(_8449, vec2(0.0));
                        highp float _8457 = max(_8452.x, _8452.y);
                        highp float _31983 = 0.0;
                        if (_8457 > 9.9999997473787516355514526367188e-05)
                        {
                            highp vec2 _8464 = _8452 / vec2(_8457);
                            _31983 = _8457 * exp2(((-1.0) * _8423) * log2(max(exp2(_8424 * log2(max(_8464.x, 9.9999997473787516355514526367188e-05))) + exp2(_8424 * log2(max(_8464.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                        }
                        else
                        {
                            _31983 = 0.0;
                        }
                        _31984 = (min(max(_8449.x, _8449.y), 0.0) + _31983) - _8414;
                        break;
                    }
                    highp float _8339 = min(_8267.x, _8267.y);
                    highp float _8342 = min(uShapeData[12], _8339);
                    highp float _8345 = min(uShapeData[13], _8339);
                    highp float _8349 = min(_8342 * 1.52799999713897705078125, _8339);
                    highp float _8358 = log2(clamp(1.0 - (0.292893230915069580078125 * (_8342 / max(_8349, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                    highp float _8359 = (-1.0) / _8358;
                    highp vec2 _8530 = abs(_8264) - _8267;
                    highp vec2 _8533 = _8530 + vec2(_8349);
                    highp vec2 _8536 = max(_8533, vec2(0.0));
                    highp float _8541 = max(_8536.x, _8536.y);
                    highp float _31980 = 0.0;
                    if (_8541 > 9.9999997473787516355514526367188e-05)
                    {
                        highp vec2 _8548 = _8536 / vec2(_8541);
                        _31980 = _8541 * exp2(((-1.0) * _8358) * log2(max(exp2(_8359 * log2(max(_8548.x, 9.9999997473787516355514526367188e-05))) + exp2(_8359 * log2(max(_8548.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                    }
                    else
                    {
                        _31980 = 0.0;
                    }
                    highp float _8368 = min(_8345 * 1.52799999713897705078125, _8339);
                    highp float _8377 = log2(clamp(1.0 - (0.292893230915069580078125 * (_8345 / max(_8368, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                    highp float _8378 = (-1.0) / _8377;
                    highp vec2 _8617 = _8530 + vec2(_8368);
                    highp vec2 _8620 = max(_8617, vec2(0.0));
                    highp float _8625 = max(_8620.x, _8620.y);
                    highp float _31982 = 0.0;
                    if (_8625 > 9.9999997473787516355514526367188e-05)
                    {
                        highp vec2 _8632 = _8620 / vec2(_8625);
                        _31982 = _8625 * exp2(((-1.0) * _8377) * log2(max(exp2(_8378 * log2(max(_8632.x, 9.9999997473787516355514526367188e-05))) + exp2(_8378 * log2(max(_8632.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                    }
                    else
                    {
                        _31982 = 0.0;
                    }
                    _31984 = mix((min(max(_8533.x, _8533.y), 0.0) + _31980) - _8349, (min(max(_8617.x, _8617.y), 0.0) + _31982) - _8368, smoothstep(-2.0, 2.0, _8264.y));
                    break;
                } while(false);
                _31985 = _31984;
                break;
            }
            else
            {
                if (uShapeData[7] == 2.0)
                {
                    highp vec2 _8277 = _1204 - _8230;
                    highp vec2 _8692 = max(_8235 * vec2(0.5), vec2(9.9999997473787516355514526367188e-05));
                    highp float _8703 = length(_8277 * (vec2(1.0) / _8692));
                    _31985 = (_8703 * (_8703 - 1.0)) / max(length(_8277 * (vec2(1.0) / (_8692 * _8692))), 9.9999997473787516355514526367188e-05);
                    break;
                }
                else
                {
                    if (uShapeData[7] == 3.0)
                    {
                        highp vec2 _8288 = _1204 - _8230;
                        highp vec2 _8291 = _8235 * vec2(0.5);
                        highp float _8750 = min(_8291.x, _8291.y);
                        highp float _8753 = min(uShapeData[12], _8750);
                        highp vec2 _8757 = abs(_8288) - _8291;
                        highp vec2 _8760 = _8757 + vec2(_8753);
                        highp float _8785 = min(uShapeData[13], _8750);
                        highp vec2 _8792 = _8757 + vec2(_8785);
                        _31985 = mix((min(max(_8760.x, _8760.y), 0.0) + length(max(_8760, vec2(0.0)))) - _8753, (min(max(_8792.x, _8792.y), 0.0) + length(max(_8792, vec2(0.0)))) - _8785, smoothstep(-2.0, 2.0, _8288.y));
                        break;
                    }
                }
            }
            _31985 = 0.0;
            break;
        } while(false);
        highp float _8815 = max(uOpticalProps.w - abs(_31979 - _31985), 0.0);
        highp float _8824 = max(uOpticalProps.w, 9.9999997473787516355514526367188e-06);
        highp float _8826 = min(_31979, _31985) - (((_8815 * _8815) * 0.25) / _8824);
        highp float _8836 = max(uOpticalProps.w - abs(_31985 - _31979), 0.0);
        if (_1190 == 2)
        {
            _32052 = mix(_8826, min(_31985, _31979) - (((_8836 * _8836) * 0.25) / _8824), 0.5);
            break;
        }
        highp vec2 _8860 = vec2(uShapeData[15], uShapeData[16]);
        highp vec2 _8865 = vec2(uShapeData[17], uShapeData[18]);
        highp float _31991 = 0.0;
        do
        {
            if (uShapeData[14] == 1.0)
            {
                highp vec2 _8894 = _1204 - _8860;
                highp vec2 _8897 = _8865 * vec2(0.5);
                highp float _31990 = 0.0;
                do
                {
                    if (uShapeData[19] == uShapeData[20])
                    {
                        highp float _9037 = min(_8897.x, _8897.y);
                        highp float _9040 = min(uShapeData[19], _9037);
                        highp float _9044 = min(_9040 * 1.52799999713897705078125, _9037);
                        highp float _9053 = log2(clamp(1.0 - (0.292893230915069580078125 * (_9040 / max(_9044, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                        highp float _9054 = (-1.0) / _9053;
                        highp vec2 _9079 = (abs(_8894) - _8897) + vec2(_9044);
                        highp vec2 _9082 = max(_9079, vec2(0.0));
                        highp float _9087 = max(_9082.x, _9082.y);
                        highp float _31989 = 0.0;
                        if (_9087 > 9.9999997473787516355514526367188e-05)
                        {
                            highp vec2 _9094 = _9082 / vec2(_9087);
                            _31989 = _9087 * exp2(((-1.0) * _9053) * log2(max(exp2(_9054 * log2(max(_9094.x, 9.9999997473787516355514526367188e-05))) + exp2(_9054 * log2(max(_9094.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                        }
                        else
                        {
                            _31989 = 0.0;
                        }
                        _31990 = (min(max(_9079.x, _9079.y), 0.0) + _31989) - _9044;
                        break;
                    }
                    highp float _8969 = min(_8897.x, _8897.y);
                    highp float _8972 = min(uShapeData[19], _8969);
                    highp float _8975 = min(uShapeData[20], _8969);
                    highp float _8979 = min(_8972 * 1.52799999713897705078125, _8969);
                    highp float _8988 = log2(clamp(1.0 - (0.292893230915069580078125 * (_8972 / max(_8979, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                    highp float _8989 = (-1.0) / _8988;
                    highp vec2 _9160 = abs(_8894) - _8897;
                    highp vec2 _9163 = _9160 + vec2(_8979);
                    highp vec2 _9166 = max(_9163, vec2(0.0));
                    highp float _9171 = max(_9166.x, _9166.y);
                    highp float _31986 = 0.0;
                    if (_9171 > 9.9999997473787516355514526367188e-05)
                    {
                        highp vec2 _9178 = _9166 / vec2(_9171);
                        _31986 = _9171 * exp2(((-1.0) * _8988) * log2(max(exp2(_8989 * log2(max(_9178.x, 9.9999997473787516355514526367188e-05))) + exp2(_8989 * log2(max(_9178.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                    }
                    else
                    {
                        _31986 = 0.0;
                    }
                    highp float _8998 = min(_8975 * 1.52799999713897705078125, _8969);
                    highp float _9007 = log2(clamp(1.0 - (0.292893230915069580078125 * (_8975 / max(_8998, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                    highp float _9008 = (-1.0) / _9007;
                    highp vec2 _9247 = _9160 + vec2(_8998);
                    highp vec2 _9250 = max(_9247, vec2(0.0));
                    highp float _9255 = max(_9250.x, _9250.y);
                    highp float _31988 = 0.0;
                    if (_9255 > 9.9999997473787516355514526367188e-05)
                    {
                        highp vec2 _9262 = _9250 / vec2(_9255);
                        _31988 = _9255 * exp2(((-1.0) * _9007) * log2(max(exp2(_9008 * log2(max(_9262.x, 9.9999997473787516355514526367188e-05))) + exp2(_9008 * log2(max(_9262.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                    }
                    else
                    {
                        _31988 = 0.0;
                    }
                    _31990 = mix((min(max(_9163.x, _9163.y), 0.0) + _31986) - _8979, (min(max(_9247.x, _9247.y), 0.0) + _31988) - _8998, smoothstep(-2.0, 2.0, _8894.y));
                    break;
                } while(false);
                _31991 = _31990;
                break;
            }
            else
            {
                if (uShapeData[14] == 2.0)
                {
                    highp vec2 _8907 = _1204 - _8860;
                    highp vec2 _9322 = max(_8865 * vec2(0.5), vec2(9.9999997473787516355514526367188e-05));
                    highp float _9333 = length(_8907 * (vec2(1.0) / _9322));
                    _31991 = (_9333 * (_9333 - 1.0)) / max(length(_8907 * (vec2(1.0) / (_9322 * _9322))), 9.9999997473787516355514526367188e-05);
                    break;
                }
                else
                {
                    if (uShapeData[14] == 3.0)
                    {
                        highp vec2 _8918 = _1204 - _8860;
                        highp vec2 _8921 = _8865 * vec2(0.5);
                        highp float _9380 = min(_8921.x, _8921.y);
                        highp float _9383 = min(uShapeData[19], _9380);
                        highp vec2 _9387 = abs(_8918) - _8921;
                        highp vec2 _9390 = _9387 + vec2(_9383);
                        highp float _9415 = min(uShapeData[20], _9380);
                        highp vec2 _9422 = _9387 + vec2(_9415);
                        _31991 = mix((min(max(_9390.x, _9390.y), 0.0) + length(max(_9390, vec2(0.0)))) - _9383, (min(max(_9422.x, _9422.y), 0.0) + length(max(_9422, vec2(0.0)))) - _9415, smoothstep(-2.0, 2.0, _8918.y));
                        break;
                    }
                }
            }
            _31991 = 0.0;
            break;
        } while(false);
        highp float _9445 = max(uOpticalProps.w - abs(_8826 - _31991), 0.0);
        highp float _9456 = min(_8826, _31991) - (((_9445 * _9445) * 0.25) / _8824);
        highp float _9466 = max(uOpticalProps.w - abs(_31991 - _31985), 0.0);
        highp float _9477 = min(_31991, _31985) - (((_9466 * _9466) * 0.25) / _8824);
        highp float _9487 = max(uOpticalProps.w - abs(_9477 - _31979), 0.0);
        if (_1190 == 3)
        {
            _32052 = mix(_9456, min(_9477, _31979) - (((_9487 * _9487) * 0.25) / _8824), 0.5);
            break;
        }
        highp vec2 _9511 = vec2(uShapeData[22], uShapeData[23]);
        highp vec2 _9516 = vec2(uShapeData[24], uShapeData[25]);
        highp float _32002 = 0.0;
        do
        {
            if (uShapeData[21] == 1.0)
            {
                highp vec2 _9545 = _1204 - _9511;
                highp vec2 _9548 = _9516 * vec2(0.5);
                highp float _32001 = 0.0;
                do
                {
                    if (uShapeData[26] == uShapeData[27])
                    {
                        highp float _9688 = min(_9548.x, _9548.y);
                        highp float _9691 = min(uShapeData[26], _9688);
                        highp float _9695 = min(_9691 * 1.52799999713897705078125, _9688);
                        highp float _9704 = log2(clamp(1.0 - (0.292893230915069580078125 * (_9691 / max(_9695, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                        highp float _9705 = (-1.0) / _9704;
                        highp vec2 _9730 = (abs(_9545) - _9548) + vec2(_9695);
                        highp vec2 _9733 = max(_9730, vec2(0.0));
                        highp float _9738 = max(_9733.x, _9733.y);
                        highp float _32000 = 0.0;
                        if (_9738 > 9.9999997473787516355514526367188e-05)
                        {
                            highp vec2 _9745 = _9733 / vec2(_9738);
                            _32000 = _9738 * exp2(((-1.0) * _9704) * log2(max(exp2(_9705 * log2(max(_9745.x, 9.9999997473787516355514526367188e-05))) + exp2(_9705 * log2(max(_9745.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                        }
                        else
                        {
                            _32000 = 0.0;
                        }
                        _32001 = (min(max(_9730.x, _9730.y), 0.0) + _32000) - _9695;
                        break;
                    }
                    highp float _9620 = min(_9548.x, _9548.y);
                    highp float _9623 = min(uShapeData[26], _9620);
                    highp float _9626 = min(uShapeData[27], _9620);
                    highp float _9630 = min(_9623 * 1.52799999713897705078125, _9620);
                    highp float _9639 = log2(clamp(1.0 - (0.292893230915069580078125 * (_9623 / max(_9630, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                    highp float _9640 = (-1.0) / _9639;
                    highp vec2 _9811 = abs(_9545) - _9548;
                    highp vec2 _9814 = _9811 + vec2(_9630);
                    highp vec2 _9817 = max(_9814, vec2(0.0));
                    highp float _9822 = max(_9817.x, _9817.y);
                    highp float _31997 = 0.0;
                    if (_9822 > 9.9999997473787516355514526367188e-05)
                    {
                        highp vec2 _9829 = _9817 / vec2(_9822);
                        _31997 = _9822 * exp2(((-1.0) * _9639) * log2(max(exp2(_9640 * log2(max(_9829.x, 9.9999997473787516355514526367188e-05))) + exp2(_9640 * log2(max(_9829.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                    }
                    else
                    {
                        _31997 = 0.0;
                    }
                    highp float _9649 = min(_9626 * 1.52799999713897705078125, _9620);
                    highp float _9658 = log2(clamp(1.0 - (0.292893230915069580078125 * (_9626 / max(_9649, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                    highp float _9659 = (-1.0) / _9658;
                    highp vec2 _9898 = _9811 + vec2(_9649);
                    highp vec2 _9901 = max(_9898, vec2(0.0));
                    highp float _9906 = max(_9901.x, _9901.y);
                    highp float _31999 = 0.0;
                    if (_9906 > 9.9999997473787516355514526367188e-05)
                    {
                        highp vec2 _9913 = _9901 / vec2(_9906);
                        _31999 = _9906 * exp2(((-1.0) * _9658) * log2(max(exp2(_9659 * log2(max(_9913.x, 9.9999997473787516355514526367188e-05))) + exp2(_9659 * log2(max(_9913.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                    }
                    else
                    {
                        _31999 = 0.0;
                    }
                    _32001 = mix((min(max(_9814.x, _9814.y), 0.0) + _31997) - _9630, (min(max(_9898.x, _9898.y), 0.0) + _31999) - _9649, smoothstep(-2.0, 2.0, _9545.y));
                    break;
                } while(false);
                _32002 = _32001;
                break;
            }
            else
            {
                if (uShapeData[21] == 2.0)
                {
                    highp vec2 _9558 = _1204 - _9511;
                    highp vec2 _9973 = max(_9516 * vec2(0.5), vec2(9.9999997473787516355514526367188e-05));
                    highp float _9984 = length(_9558 * (vec2(1.0) / _9973));
                    _32002 = (_9984 * (_9984 - 1.0)) / max(length(_9558 * (vec2(1.0) / (_9973 * _9973))), 9.9999997473787516355514526367188e-05);
                    break;
                }
                else
                {
                    if (uShapeData[21] == 3.0)
                    {
                        highp vec2 _9569 = _1204 - _9511;
                        highp vec2 _9572 = _9516 * vec2(0.5);
                        highp float _10031 = min(_9572.x, _9572.y);
                        highp float _10034 = min(uShapeData[26], _10031);
                        highp vec2 _10038 = abs(_9569) - _9572;
                        highp vec2 _10041 = _10038 + vec2(_10034);
                        highp float _10066 = min(uShapeData[27], _10031);
                        highp vec2 _10073 = _10038 + vec2(_10066);
                        _32002 = mix((min(max(_10041.x, _10041.y), 0.0) + length(max(_10041, vec2(0.0)))) - _10034, (min(max(_10073.x, _10073.y), 0.0) + length(max(_10073, vec2(0.0)))) - _10066, smoothstep(-2.0, 2.0, _9569.y));
                        break;
                    }
                }
            }
            _32002 = 0.0;
            break;
        } while(false);
        highp float _10096 = max(uOpticalProps.w - abs(_9456 - _32002), 0.0);
        highp float _10107 = min(_9456, _32002) - (((_10096 * _10096) * 0.25) / _8824);
        highp float _10117 = max(uOpticalProps.w - abs(_32002 - _31991), 0.0);
        highp float _10128 = min(_32002, _31991) - (((_10117 * _10117) * 0.25) / _8824);
        highp float _10138 = max(uOpticalProps.w - abs(_10128 - _31985), 0.0);
        highp float _10149 = min(_10128, _31985) - (((_10138 * _10138) * 0.25) / _8824);
        highp float _10159 = max(uOpticalProps.w - abs(_10149 - _31979), 0.0);
        if (_1190 == 4)
        {
            _32052 = mix(_10107, min(_10149, _31979) - (((_10159 * _10159) * 0.25) / _8824), 0.5);
            break;
        }
        highp vec2 _10183 = vec2(uShapeData[29], uShapeData[30]);
        highp vec2 _10188 = vec2(uShapeData[31], uShapeData[32]);
        highp float _32013 = 0.0;
        do
        {
            if (uShapeData[28] == 1.0)
            {
                highp vec2 _10217 = _1204 - _10183;
                highp vec2 _10220 = _10188 * vec2(0.5);
                highp float _32012 = 0.0;
                do
                {
                    if (uShapeData[33] == uShapeData[34])
                    {
                        highp float _10360 = min(_10220.x, _10220.y);
                        highp float _10363 = min(uShapeData[33], _10360);
                        highp float _10367 = min(_10363 * 1.52799999713897705078125, _10360);
                        highp float _10376 = log2(clamp(1.0 - (0.292893230915069580078125 * (_10363 / max(_10367, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                        highp float _10377 = (-1.0) / _10376;
                        highp vec2 _10402 = (abs(_10217) - _10220) + vec2(_10367);
                        highp vec2 _10405 = max(_10402, vec2(0.0));
                        highp float _10410 = max(_10405.x, _10405.y);
                        highp float _32011 = 0.0;
                        if (_10410 > 9.9999997473787516355514526367188e-05)
                        {
                            highp vec2 _10417 = _10405 / vec2(_10410);
                            _32011 = _10410 * exp2(((-1.0) * _10376) * log2(max(exp2(_10377 * log2(max(_10417.x, 9.9999997473787516355514526367188e-05))) + exp2(_10377 * log2(max(_10417.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                        }
                        else
                        {
                            _32011 = 0.0;
                        }
                        _32012 = (min(max(_10402.x, _10402.y), 0.0) + _32011) - _10367;
                        break;
                    }
                    highp float _10292 = min(_10220.x, _10220.y);
                    highp float _10295 = min(uShapeData[33], _10292);
                    highp float _10298 = min(uShapeData[34], _10292);
                    highp float _10302 = min(_10295 * 1.52799999713897705078125, _10292);
                    highp float _10311 = log2(clamp(1.0 - (0.292893230915069580078125 * (_10295 / max(_10302, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                    highp float _10312 = (-1.0) / _10311;
                    highp vec2 _10483 = abs(_10217) - _10220;
                    highp vec2 _10486 = _10483 + vec2(_10302);
                    highp vec2 _10489 = max(_10486, vec2(0.0));
                    highp float _10494 = max(_10489.x, _10489.y);
                    highp float _32008 = 0.0;
                    if (_10494 > 9.9999997473787516355514526367188e-05)
                    {
                        highp vec2 _10501 = _10489 / vec2(_10494);
                        _32008 = _10494 * exp2(((-1.0) * _10311) * log2(max(exp2(_10312 * log2(max(_10501.x, 9.9999997473787516355514526367188e-05))) + exp2(_10312 * log2(max(_10501.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                    }
                    else
                    {
                        _32008 = 0.0;
                    }
                    highp float _10321 = min(_10298 * 1.52799999713897705078125, _10292);
                    highp float _10330 = log2(clamp(1.0 - (0.292893230915069580078125 * (_10298 / max(_10321, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                    highp float _10331 = (-1.0) / _10330;
                    highp vec2 _10570 = _10483 + vec2(_10321);
                    highp vec2 _10573 = max(_10570, vec2(0.0));
                    highp float _10578 = max(_10573.x, _10573.y);
                    highp float _32010 = 0.0;
                    if (_10578 > 9.9999997473787516355514526367188e-05)
                    {
                        highp vec2 _10585 = _10573 / vec2(_10578);
                        _32010 = _10578 * exp2(((-1.0) * _10330) * log2(max(exp2(_10331 * log2(max(_10585.x, 9.9999997473787516355514526367188e-05))) + exp2(_10331 * log2(max(_10585.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                    }
                    else
                    {
                        _32010 = 0.0;
                    }
                    _32012 = mix((min(max(_10486.x, _10486.y), 0.0) + _32008) - _10302, (min(max(_10570.x, _10570.y), 0.0) + _32010) - _10321, smoothstep(-2.0, 2.0, _10217.y));
                    break;
                } while(false);
                _32013 = _32012;
                break;
            }
            else
            {
                if (uShapeData[28] == 2.0)
                {
                    highp vec2 _10230 = _1204 - _10183;
                    highp vec2 _10645 = max(_10188 * vec2(0.5), vec2(9.9999997473787516355514526367188e-05));
                    highp float _10656 = length(_10230 * (vec2(1.0) / _10645));
                    _32013 = (_10656 * (_10656 - 1.0)) / max(length(_10230 * (vec2(1.0) / (_10645 * _10645))), 9.9999997473787516355514526367188e-05);
                    break;
                }
                else
                {
                    if (uShapeData[28] == 3.0)
                    {
                        highp vec2 _10241 = _1204 - _10183;
                        highp vec2 _10244 = _10188 * vec2(0.5);
                        highp float _10703 = min(_10244.x, _10244.y);
                        highp float _10706 = min(uShapeData[33], _10703);
                        highp vec2 _10710 = abs(_10241) - _10244;
                        highp vec2 _10713 = _10710 + vec2(_10706);
                        highp float _10738 = min(uShapeData[34], _10703);
                        highp vec2 _10745 = _10710 + vec2(_10738);
                        _32013 = mix((min(max(_10713.x, _10713.y), 0.0) + length(max(_10713, vec2(0.0)))) - _10706, (min(max(_10745.x, _10745.y), 0.0) + length(max(_10745, vec2(0.0)))) - _10738, smoothstep(-2.0, 2.0, _10241.y));
                        break;
                    }
                }
            }
            _32013 = 0.0;
            break;
        } while(false);
        highp float _10768 = max(uOpticalProps.w - abs(_10107 - _32013), 0.0);
        highp float _10779 = min(_10107, _32013) - (((_10768 * _10768) * 0.25) / _8824);
        highp float _10789 = max(uOpticalProps.w - abs(_32013 - _32002), 0.0);
        highp float _10800 = min(_32013, _32002) - (((_10789 * _10789) * 0.25) / _8824);
        highp float _10810 = max(uOpticalProps.w - abs(_10800 - _31991), 0.0);
        highp float _10821 = min(_10800, _31991) - (((_10810 * _10810) * 0.25) / _8824);
        highp float _10831 = max(uOpticalProps.w - abs(_10821 - _31985), 0.0);
        highp float _10842 = min(_10821, _31985) - (((_10831 * _10831) * 0.25) / _8824);
        highp float _10852 = max(uOpticalProps.w - abs(_10842 - _31979), 0.0);
        if (_1190 == 5)
        {
            _32052 = mix(_10779, min(_10842, _31979) - (((_10852 * _10852) * 0.25) / _8824), 0.5);
            break;
        }
        highp vec2 _10876 = vec2(uShapeData[36], uShapeData[37]);
        highp vec2 _10881 = vec2(uShapeData[38], uShapeData[39]);
        highp float _32024 = 0.0;
        do
        {
            if (uShapeData[35] == 1.0)
            {
                highp vec2 _10910 = _1204 - _10876;
                highp vec2 _10913 = _10881 * vec2(0.5);
                highp float _32023 = 0.0;
                do
                {
                    if (uShapeData[40] == uShapeData[41])
                    {
                        highp float _11053 = min(_10913.x, _10913.y);
                        highp float _11056 = min(uShapeData[40], _11053);
                        highp float _11060 = min(_11056 * 1.52799999713897705078125, _11053);
                        highp float _11069 = log2(clamp(1.0 - (0.292893230915069580078125 * (_11056 / max(_11060, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                        highp float _11070 = (-1.0) / _11069;
                        highp vec2 _11095 = (abs(_10910) - _10913) + vec2(_11060);
                        highp vec2 _11098 = max(_11095, vec2(0.0));
                        highp float _11103 = max(_11098.x, _11098.y);
                        highp float _32022 = 0.0;
                        if (_11103 > 9.9999997473787516355514526367188e-05)
                        {
                            highp vec2 _11110 = _11098 / vec2(_11103);
                            _32022 = _11103 * exp2(((-1.0) * _11069) * log2(max(exp2(_11070 * log2(max(_11110.x, 9.9999997473787516355514526367188e-05))) + exp2(_11070 * log2(max(_11110.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                        }
                        else
                        {
                            _32022 = 0.0;
                        }
                        _32023 = (min(max(_11095.x, _11095.y), 0.0) + _32022) - _11060;
                        break;
                    }
                    highp float _10985 = min(_10913.x, _10913.y);
                    highp float _10988 = min(uShapeData[40], _10985);
                    highp float _10991 = min(uShapeData[41], _10985);
                    highp float _10995 = min(_10988 * 1.52799999713897705078125, _10985);
                    highp float _11004 = log2(clamp(1.0 - (0.292893230915069580078125 * (_10988 / max(_10995, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                    highp float _11005 = (-1.0) / _11004;
                    highp vec2 _11176 = abs(_10910) - _10913;
                    highp vec2 _11179 = _11176 + vec2(_10995);
                    highp vec2 _11182 = max(_11179, vec2(0.0));
                    highp float _11187 = max(_11182.x, _11182.y);
                    highp float _32019 = 0.0;
                    if (_11187 > 9.9999997473787516355514526367188e-05)
                    {
                        highp vec2 _11194 = _11182 / vec2(_11187);
                        _32019 = _11187 * exp2(((-1.0) * _11004) * log2(max(exp2(_11005 * log2(max(_11194.x, 9.9999997473787516355514526367188e-05))) + exp2(_11005 * log2(max(_11194.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                    }
                    else
                    {
                        _32019 = 0.0;
                    }
                    highp float _11014 = min(_10991 * 1.52799999713897705078125, _10985);
                    highp float _11023 = log2(clamp(1.0 - (0.292893230915069580078125 * (_10991 / max(_11014, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                    highp float _11024 = (-1.0) / _11023;
                    highp vec2 _11263 = _11176 + vec2(_11014);
                    highp vec2 _11266 = max(_11263, vec2(0.0));
                    highp float _11271 = max(_11266.x, _11266.y);
                    highp float _32021 = 0.0;
                    if (_11271 > 9.9999997473787516355514526367188e-05)
                    {
                        highp vec2 _11278 = _11266 / vec2(_11271);
                        _32021 = _11271 * exp2(((-1.0) * _11023) * log2(max(exp2(_11024 * log2(max(_11278.x, 9.9999997473787516355514526367188e-05))) + exp2(_11024 * log2(max(_11278.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                    }
                    else
                    {
                        _32021 = 0.0;
                    }
                    _32023 = mix((min(max(_11179.x, _11179.y), 0.0) + _32019) - _10995, (min(max(_11263.x, _11263.y), 0.0) + _32021) - _11014, smoothstep(-2.0, 2.0, _10910.y));
                    break;
                } while(false);
                _32024 = _32023;
                break;
            }
            else
            {
                if (uShapeData[35] == 2.0)
                {
                    highp vec2 _10923 = _1204 - _10876;
                    highp vec2 _11338 = max(_10881 * vec2(0.5), vec2(9.9999997473787516355514526367188e-05));
                    highp float _11349 = length(_10923 * (vec2(1.0) / _11338));
                    _32024 = (_11349 * (_11349 - 1.0)) / max(length(_10923 * (vec2(1.0) / (_11338 * _11338))), 9.9999997473787516355514526367188e-05);
                    break;
                }
                else
                {
                    if (uShapeData[35] == 3.0)
                    {
                        highp vec2 _10934 = _1204 - _10876;
                        highp vec2 _10937 = _10881 * vec2(0.5);
                        highp float _11396 = min(_10937.x, _10937.y);
                        highp float _11399 = min(uShapeData[40], _11396);
                        highp vec2 _11403 = abs(_10934) - _10937;
                        highp vec2 _11406 = _11403 + vec2(_11399);
                        highp float _11431 = min(uShapeData[41], _11396);
                        highp vec2 _11438 = _11403 + vec2(_11431);
                        _32024 = mix((min(max(_11406.x, _11406.y), 0.0) + length(max(_11406, vec2(0.0)))) - _11399, (min(max(_11438.x, _11438.y), 0.0) + length(max(_11438, vec2(0.0)))) - _11431, smoothstep(-2.0, 2.0, _10934.y));
                        break;
                    }
                }
            }
            _32024 = 0.0;
            break;
        } while(false);
        highp float _11461 = max(uOpticalProps.w - abs(_10779 - _32024), 0.0);
        highp float _11472 = min(_10779, _32024) - (((_11461 * _11461) * 0.25) / _8824);
        highp float _11482 = max(uOpticalProps.w - abs(_32024 - _32013), 0.0);
        highp float _11493 = min(_32024, _32013) - (((_11482 * _11482) * 0.25) / _8824);
        highp float _11503 = max(uOpticalProps.w - abs(_11493 - _32002), 0.0);
        highp float _11514 = min(_11493, _32002) - (((_11503 * _11503) * 0.25) / _8824);
        highp float _11524 = max(uOpticalProps.w - abs(_11514 - _31991), 0.0);
        highp float _11535 = min(_11514, _31991) - (((_11524 * _11524) * 0.25) / _8824);
        highp float _11545 = max(uOpticalProps.w - abs(_11535 - _31985), 0.0);
        highp float _11556 = min(_11535, _31985) - (((_11545 * _11545) * 0.25) / _8824);
        highp float _11566 = max(uOpticalProps.w - abs(_11556 - _31979), 0.0);
        if (_1190 == 6)
        {
            _32052 = mix(_11472, min(_11556, _31979) - (((_11566 * _11566) * 0.25) / _8824), 0.5);
            break;
        }
        highp vec2 _11590 = vec2(uShapeData[43], uShapeData[44]);
        highp vec2 _11595 = vec2(uShapeData[45], uShapeData[46]);
        highp float _32035 = 0.0;
        do
        {
            if (uShapeData[42] == 1.0)
            {
                highp vec2 _11624 = _1204 - _11590;
                highp vec2 _11627 = _11595 * vec2(0.5);
                highp float _32034 = 0.0;
                do
                {
                    if (uShapeData[47] == uShapeData[48])
                    {
                        highp float _11767 = min(_11627.x, _11627.y);
                        highp float _11770 = min(uShapeData[47], _11767);
                        highp float _11774 = min(_11770 * 1.52799999713897705078125, _11767);
                        highp float _11783 = log2(clamp(1.0 - (0.292893230915069580078125 * (_11770 / max(_11774, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                        highp float _11784 = (-1.0) / _11783;
                        highp vec2 _11809 = (abs(_11624) - _11627) + vec2(_11774);
                        highp vec2 _11812 = max(_11809, vec2(0.0));
                        highp float _11817 = max(_11812.x, _11812.y);
                        highp float _32033 = 0.0;
                        if (_11817 > 9.9999997473787516355514526367188e-05)
                        {
                            highp vec2 _11824 = _11812 / vec2(_11817);
                            _32033 = _11817 * exp2(((-1.0) * _11783) * log2(max(exp2(_11784 * log2(max(_11824.x, 9.9999997473787516355514526367188e-05))) + exp2(_11784 * log2(max(_11824.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                        }
                        else
                        {
                            _32033 = 0.0;
                        }
                        _32034 = (min(max(_11809.x, _11809.y), 0.0) + _32033) - _11774;
                        break;
                    }
                    highp float _11699 = min(_11627.x, _11627.y);
                    highp float _11702 = min(uShapeData[47], _11699);
                    highp float _11705 = min(uShapeData[48], _11699);
                    highp float _11709 = min(_11702 * 1.52799999713897705078125, _11699);
                    highp float _11718 = log2(clamp(1.0 - (0.292893230915069580078125 * (_11702 / max(_11709, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                    highp float _11719 = (-1.0) / _11718;
                    highp vec2 _11890 = abs(_11624) - _11627;
                    highp vec2 _11893 = _11890 + vec2(_11709);
                    highp vec2 _11896 = max(_11893, vec2(0.0));
                    highp float _11901 = max(_11896.x, _11896.y);
                    highp float _32030 = 0.0;
                    if (_11901 > 9.9999997473787516355514526367188e-05)
                    {
                        highp vec2 _11908 = _11896 / vec2(_11901);
                        _32030 = _11901 * exp2(((-1.0) * _11718) * log2(max(exp2(_11719 * log2(max(_11908.x, 9.9999997473787516355514526367188e-05))) + exp2(_11719 * log2(max(_11908.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                    }
                    else
                    {
                        _32030 = 0.0;
                    }
                    highp float _11728 = min(_11705 * 1.52799999713897705078125, _11699);
                    highp float _11737 = log2(clamp(1.0 - (0.292893230915069580078125 * (_11705 / max(_11728, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                    highp float _11738 = (-1.0) / _11737;
                    highp vec2 _11977 = _11890 + vec2(_11728);
                    highp vec2 _11980 = max(_11977, vec2(0.0));
                    highp float _11985 = max(_11980.x, _11980.y);
                    highp float _32032 = 0.0;
                    if (_11985 > 9.9999997473787516355514526367188e-05)
                    {
                        highp vec2 _11992 = _11980 / vec2(_11985);
                        _32032 = _11985 * exp2(((-1.0) * _11737) * log2(max(exp2(_11738 * log2(max(_11992.x, 9.9999997473787516355514526367188e-05))) + exp2(_11738 * log2(max(_11992.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                    }
                    else
                    {
                        _32032 = 0.0;
                    }
                    _32034 = mix((min(max(_11893.x, _11893.y), 0.0) + _32030) - _11709, (min(max(_11977.x, _11977.y), 0.0) + _32032) - _11728, smoothstep(-2.0, 2.0, _11624.y));
                    break;
                } while(false);
                _32035 = _32034;
                break;
            }
            else
            {
                if (uShapeData[42] == 2.0)
                {
                    highp vec2 _11637 = _1204 - _11590;
                    highp vec2 _12052 = max(_11595 * vec2(0.5), vec2(9.9999997473787516355514526367188e-05));
                    highp float _12063 = length(_11637 * (vec2(1.0) / _12052));
                    _32035 = (_12063 * (_12063 - 1.0)) / max(length(_11637 * (vec2(1.0) / (_12052 * _12052))), 9.9999997473787516355514526367188e-05);
                    break;
                }
                else
                {
                    if (uShapeData[42] == 3.0)
                    {
                        highp vec2 _11648 = _1204 - _11590;
                        highp vec2 _11651 = _11595 * vec2(0.5);
                        highp float _12110 = min(_11651.x, _11651.y);
                        highp float _12113 = min(uShapeData[47], _12110);
                        highp vec2 _12117 = abs(_11648) - _11651;
                        highp vec2 _12120 = _12117 + vec2(_12113);
                        highp float _12145 = min(uShapeData[48], _12110);
                        highp vec2 _12152 = _12117 + vec2(_12145);
                        _32035 = mix((min(max(_12120.x, _12120.y), 0.0) + length(max(_12120, vec2(0.0)))) - _12113, (min(max(_12152.x, _12152.y), 0.0) + length(max(_12152, vec2(0.0)))) - _12145, smoothstep(-2.0, 2.0, _11648.y));
                        break;
                    }
                }
            }
            _32035 = 0.0;
            break;
        } while(false);
        highp float _12175 = max(uOpticalProps.w - abs(_11472 - _32035), 0.0);
        highp float _12186 = min(_11472, _32035) - (((_12175 * _12175) * 0.25) / _8824);
        highp float _12196 = max(uOpticalProps.w - abs(_32035 - _32024), 0.0);
        highp float _12207 = min(_32035, _32024) - (((_12196 * _12196) * 0.25) / _8824);
        highp float _12217 = max(uOpticalProps.w - abs(_12207 - _32013), 0.0);
        highp float _12228 = min(_12207, _32013) - (((_12217 * _12217) * 0.25) / _8824);
        highp float _12238 = max(uOpticalProps.w - abs(_12228 - _32002), 0.0);
        highp float _12249 = min(_12228, _32002) - (((_12238 * _12238) * 0.25) / _8824);
        highp float _12259 = max(uOpticalProps.w - abs(_12249 - _31991), 0.0);
        highp float _12270 = min(_12249, _31991) - (((_12259 * _12259) * 0.25) / _8824);
        highp float _12280 = max(uOpticalProps.w - abs(_12270 - _31985), 0.0);
        highp float _12291 = min(_12270, _31985) - (((_12280 * _12280) * 0.25) / _8824);
        highp float _12301 = max(uOpticalProps.w - abs(_12291 - _31979), 0.0);
        if (_1190 == 7)
        {
            _32052 = mix(_12186, min(_12291, _31979) - (((_12301 * _12301) * 0.25) / _8824), 0.5);
            break;
        }
        highp vec2 _12325 = vec2(uShapeData[50], uShapeData[51]);
        highp vec2 _12330 = vec2(uShapeData[52], uShapeData[53]);
        highp float _32046 = 0.0;
        do
        {
            if (uShapeData[49] == 1.0)
            {
                highp vec2 _12359 = _1204 - _12325;
                highp vec2 _12362 = _12330 * vec2(0.5);
                highp float _32045 = 0.0;
                do
                {
                    if (uShapeData[54] == uShapeData[55])
                    {
                        highp float _12502 = min(_12362.x, _12362.y);
                        highp float _12505 = min(uShapeData[54], _12502);
                        highp float _12509 = min(_12505 * 1.52799999713897705078125, _12502);
                        highp float _12518 = log2(clamp(1.0 - (0.292893230915069580078125 * (_12505 / max(_12509, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                        highp float _12519 = (-1.0) / _12518;
                        highp vec2 _12544 = (abs(_12359) - _12362) + vec2(_12509);
                        highp vec2 _12547 = max(_12544, vec2(0.0));
                        highp float _12552 = max(_12547.x, _12547.y);
                        highp float _32044 = 0.0;
                        if (_12552 > 9.9999997473787516355514526367188e-05)
                        {
                            highp vec2 _12559 = _12547 / vec2(_12552);
                            _32044 = _12552 * exp2(((-1.0) * _12518) * log2(max(exp2(_12519 * log2(max(_12559.x, 9.9999997473787516355514526367188e-05))) + exp2(_12519 * log2(max(_12559.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                        }
                        else
                        {
                            _32044 = 0.0;
                        }
                        _32045 = (min(max(_12544.x, _12544.y), 0.0) + _32044) - _12509;
                        break;
                    }
                    highp float _12434 = min(_12362.x, _12362.y);
                    highp float _12437 = min(uShapeData[54], _12434);
                    highp float _12440 = min(uShapeData[55], _12434);
                    highp float _12444 = min(_12437 * 1.52799999713897705078125, _12434);
                    highp float _12453 = log2(clamp(1.0 - (0.292893230915069580078125 * (_12437 / max(_12444, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                    highp float _12454 = (-1.0) / _12453;
                    highp vec2 _12625 = abs(_12359) - _12362;
                    highp vec2 _12628 = _12625 + vec2(_12444);
                    highp vec2 _12631 = max(_12628, vec2(0.0));
                    highp float _12636 = max(_12631.x, _12631.y);
                    highp float _32041 = 0.0;
                    if (_12636 > 9.9999997473787516355514526367188e-05)
                    {
                        highp vec2 _12643 = _12631 / vec2(_12636);
                        _32041 = _12636 * exp2(((-1.0) * _12453) * log2(max(exp2(_12454 * log2(max(_12643.x, 9.9999997473787516355514526367188e-05))) + exp2(_12454 * log2(max(_12643.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                    }
                    else
                    {
                        _32041 = 0.0;
                    }
                    highp float _12463 = min(_12440 * 1.52799999713897705078125, _12434);
                    highp float _12472 = log2(clamp(1.0 - (0.292893230915069580078125 * (_12440 / max(_12463, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                    highp float _12473 = (-1.0) / _12472;
                    highp vec2 _12712 = _12625 + vec2(_12463);
                    highp vec2 _12715 = max(_12712, vec2(0.0));
                    highp float _12720 = max(_12715.x, _12715.y);
                    highp float _32043 = 0.0;
                    if (_12720 > 9.9999997473787516355514526367188e-05)
                    {
                        highp vec2 _12727 = _12715 / vec2(_12720);
                        _32043 = _12720 * exp2(((-1.0) * _12472) * log2(max(exp2(_12473 * log2(max(_12727.x, 9.9999997473787516355514526367188e-05))) + exp2(_12473 * log2(max(_12727.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                    }
                    else
                    {
                        _32043 = 0.0;
                    }
                    _32045 = mix((min(max(_12628.x, _12628.y), 0.0) + _32041) - _12444, (min(max(_12712.x, _12712.y), 0.0) + _32043) - _12463, smoothstep(-2.0, 2.0, _12359.y));
                    break;
                } while(false);
                _32046 = _32045;
                break;
            }
            else
            {
                if (uShapeData[49] == 2.0)
                {
                    highp vec2 _12372 = _1204 - _12325;
                    highp vec2 _12787 = max(_12330 * vec2(0.5), vec2(9.9999997473787516355514526367188e-05));
                    highp float _12798 = length(_12372 * (vec2(1.0) / _12787));
                    _32046 = (_12798 * (_12798 - 1.0)) / max(length(_12372 * (vec2(1.0) / (_12787 * _12787))), 9.9999997473787516355514526367188e-05);
                    break;
                }
                else
                {
                    if (uShapeData[49] == 3.0)
                    {
                        highp vec2 _12383 = _1204 - _12325;
                        highp vec2 _12386 = _12330 * vec2(0.5);
                        highp float _12845 = min(_12386.x, _12386.y);
                        highp float _12848 = min(uShapeData[54], _12845);
                        highp vec2 _12852 = abs(_12383) - _12386;
                        highp vec2 _12855 = _12852 + vec2(_12848);
                        highp float _12880 = min(uShapeData[55], _12845);
                        highp vec2 _12887 = _12852 + vec2(_12880);
                        _32046 = mix((min(max(_12855.x, _12855.y), 0.0) + length(max(_12855, vec2(0.0)))) - _12848, (min(max(_12887.x, _12887.y), 0.0) + length(max(_12887, vec2(0.0)))) - _12880, smoothstep(-2.0, 2.0, _12383.y));
                        break;
                    }
                }
            }
            _32046 = 0.0;
            break;
        } while(false);
        highp float _12910 = max(uOpticalProps.w - abs(_12186 - _32046), 0.0);
        highp float _12921 = min(_12186, _32046) - (((_12910 * _12910) * 0.25) / _8824);
        highp float _12931 = max(uOpticalProps.w - abs(_32046 - _32035), 0.0);
        highp float _12942 = min(_32046, _32035) - (((_12931 * _12931) * 0.25) / _8824);
        highp float _12952 = max(uOpticalProps.w - abs(_12942 - _32024), 0.0);
        highp float _12963 = min(_12942, _32024) - (((_12952 * _12952) * 0.25) / _8824);
        highp float _12973 = max(uOpticalProps.w - abs(_12963 - _32013), 0.0);
        highp float _12984 = min(_12963, _32013) - (((_12973 * _12973) * 0.25) / _8824);
        highp float _12994 = max(uOpticalProps.w - abs(_12984 - _32002), 0.0);
        highp float _13005 = min(_12984, _32002) - (((_12994 * _12994) * 0.25) / _8824);
        highp float _13015 = max(uOpticalProps.w - abs(_13005 - _31991), 0.0);
        highp float _13026 = min(_13005, _31991) - (((_13015 * _13015) * 0.25) / _8824);
        highp float _13036 = max(uOpticalProps.w - abs(_13026 - _31985), 0.0);
        highp float _13047 = min(_13026, _31985) - (((_13036 * _13036) * 0.25) / _8824);
        highp float _13057 = max(uOpticalProps.w - abs(_13047 - _31979), 0.0);
        highp float _13068 = min(_13047, _31979) - (((_13057 * _13057) * 0.25) / _8824);
        if (_1190 == 8)
        {
            _32052 = mix(_12921, _13068, 0.5);
            break;
        }
        _32052 = mix(_12921, _13068, 0.5);
        break;
    } while(false);
    highp vec2 _1216 = _fragCoord - _1203;
    highp float _32131 = 0.0;
    do
    {
        if (_1605)
        {
            _32131 = 1000000000.0;
            break;
        }
        highp vec2 _13449 = vec2(uShapeData[1], uShapeData[2]);
        highp vec2 _13454 = vec2(uShapeData[3], uShapeData[4]);
        highp float _32058 = 0.0;
        do
        {
            if (uShapeData[0] == 1.0)
            {
                highp vec2 _13483 = _1216 - _13449;
                highp vec2 _13486 = _13454 * vec2(0.5);
                highp float _32057 = 0.0;
                do
                {
                    if (uShapeData[5] == uShapeData[6])
                    {
                        highp float _13626 = min(_13486.x, _13486.y);
                        highp float _13629 = min(uShapeData[5], _13626);
                        highp float _13633 = min(_13629 * 1.52799999713897705078125, _13626);
                        highp float _13642 = log2(clamp(1.0 - (0.292893230915069580078125 * (_13629 / max(_13633, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                        highp float _13643 = (-1.0) / _13642;
                        highp vec2 _13668 = (abs(_13483) - _13486) + vec2(_13633);
                        highp vec2 _13671 = max(_13668, vec2(0.0));
                        highp float _13676 = max(_13671.x, _13671.y);
                        highp float _32056 = 0.0;
                        if (_13676 > 9.9999997473787516355514526367188e-05)
                        {
                            highp vec2 _13683 = _13671 / vec2(_13676);
                            _32056 = _13676 * exp2(((-1.0) * _13642) * log2(max(exp2(_13643 * log2(max(_13683.x, 9.9999997473787516355514526367188e-05))) + exp2(_13643 * log2(max(_13683.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                        }
                        else
                        {
                            _32056 = 0.0;
                        }
                        _32057 = (min(max(_13668.x, _13668.y), 0.0) + _32056) - _13633;
                        break;
                    }
                    highp float _13558 = min(_13486.x, _13486.y);
                    highp float _13561 = min(uShapeData[5], _13558);
                    highp float _13564 = min(uShapeData[6], _13558);
                    highp float _13568 = min(_13561 * 1.52799999713897705078125, _13558);
                    highp float _13577 = log2(clamp(1.0 - (0.292893230915069580078125 * (_13561 / max(_13568, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                    highp float _13578 = (-1.0) / _13577;
                    highp vec2 _13749 = abs(_13483) - _13486;
                    highp vec2 _13752 = _13749 + vec2(_13568);
                    highp vec2 _13755 = max(_13752, vec2(0.0));
                    highp float _13760 = max(_13755.x, _13755.y);
                    highp float _32053 = 0.0;
                    if (_13760 > 9.9999997473787516355514526367188e-05)
                    {
                        highp vec2 _13767 = _13755 / vec2(_13760);
                        _32053 = _13760 * exp2(((-1.0) * _13577) * log2(max(exp2(_13578 * log2(max(_13767.x, 9.9999997473787516355514526367188e-05))) + exp2(_13578 * log2(max(_13767.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                    }
                    else
                    {
                        _32053 = 0.0;
                    }
                    highp float _13587 = min(_13564 * 1.52799999713897705078125, _13558);
                    highp float _13596 = log2(clamp(1.0 - (0.292893230915069580078125 * (_13564 / max(_13587, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                    highp float _13597 = (-1.0) / _13596;
                    highp vec2 _13836 = _13749 + vec2(_13587);
                    highp vec2 _13839 = max(_13836, vec2(0.0));
                    highp float _13844 = max(_13839.x, _13839.y);
                    highp float _32055 = 0.0;
                    if (_13844 > 9.9999997473787516355514526367188e-05)
                    {
                        highp vec2 _13851 = _13839 / vec2(_13844);
                        _32055 = _13844 * exp2(((-1.0) * _13596) * log2(max(exp2(_13597 * log2(max(_13851.x, 9.9999997473787516355514526367188e-05))) + exp2(_13597 * log2(max(_13851.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                    }
                    else
                    {
                        _32055 = 0.0;
                    }
                    _32057 = mix((min(max(_13752.x, _13752.y), 0.0) + _32053) - _13568, (min(max(_13836.x, _13836.y), 0.0) + _32055) - _13587, smoothstep(-2.0, 2.0, _13483.y));
                    break;
                } while(false);
                _32058 = _32057;
                break;
            }
            else
            {
                if (uShapeData[0] == 2.0)
                {
                    highp vec2 _13496 = _1216 - _13449;
                    highp vec2 _13911 = max(_13454 * vec2(0.5), vec2(9.9999997473787516355514526367188e-05));
                    highp float _13922 = length(_13496 * (vec2(1.0) / _13911));
                    _32058 = (_13922 * (_13922 - 1.0)) / max(length(_13496 * (vec2(1.0) / (_13911 * _13911))), 9.9999997473787516355514526367188e-05);
                    break;
                }
                else
                {
                    if (uShapeData[0] == 3.0)
                    {
                        highp vec2 _13507 = _1216 - _13449;
                        highp vec2 _13510 = _13454 * vec2(0.5);
                        highp float _13969 = min(_13510.x, _13510.y);
                        highp float _13972 = min(uShapeData[5], _13969);
                        highp vec2 _13976 = abs(_13507) - _13510;
                        highp vec2 _13979 = _13976 + vec2(_13972);
                        highp float _14004 = min(uShapeData[6], _13969);
                        highp vec2 _14011 = _13976 + vec2(_14004);
                        _32058 = mix((min(max(_13979.x, _13979.y), 0.0) + length(max(_13979, vec2(0.0)))) - _13972, (min(max(_14011.x, _14011.y), 0.0) + length(max(_14011, vec2(0.0)))) - _14004, smoothstep(-2.0, 2.0, _13507.y));
                        break;
                    }
                }
            }
            _32058 = 0.0;
            break;
        } while(false);
        if (_1190 == 1)
        {
            _32131 = _32058;
            break;
        }
        highp vec2 _14037 = vec2(uShapeData[8], uShapeData[9]);
        highp vec2 _14042 = vec2(uShapeData[10], uShapeData[11]);
        highp float _32064 = 0.0;
        do
        {
            if (uShapeData[7] == 1.0)
            {
                highp vec2 _14071 = _1216 - _14037;
                highp vec2 _14074 = _14042 * vec2(0.5);
                highp float _32063 = 0.0;
                do
                {
                    if (uShapeData[12] == uShapeData[13])
                    {
                        highp float _14214 = min(_14074.x, _14074.y);
                        highp float _14217 = min(uShapeData[12], _14214);
                        highp float _14221 = min(_14217 * 1.52799999713897705078125, _14214);
                        highp float _14230 = log2(clamp(1.0 - (0.292893230915069580078125 * (_14217 / max(_14221, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                        highp float _14231 = (-1.0) / _14230;
                        highp vec2 _14256 = (abs(_14071) - _14074) + vec2(_14221);
                        highp vec2 _14259 = max(_14256, vec2(0.0));
                        highp float _14264 = max(_14259.x, _14259.y);
                        highp float _32062 = 0.0;
                        if (_14264 > 9.9999997473787516355514526367188e-05)
                        {
                            highp vec2 _14271 = _14259 / vec2(_14264);
                            _32062 = _14264 * exp2(((-1.0) * _14230) * log2(max(exp2(_14231 * log2(max(_14271.x, 9.9999997473787516355514526367188e-05))) + exp2(_14231 * log2(max(_14271.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                        }
                        else
                        {
                            _32062 = 0.0;
                        }
                        _32063 = (min(max(_14256.x, _14256.y), 0.0) + _32062) - _14221;
                        break;
                    }
                    highp float _14146 = min(_14074.x, _14074.y);
                    highp float _14149 = min(uShapeData[12], _14146);
                    highp float _14152 = min(uShapeData[13], _14146);
                    highp float _14156 = min(_14149 * 1.52799999713897705078125, _14146);
                    highp float _14165 = log2(clamp(1.0 - (0.292893230915069580078125 * (_14149 / max(_14156, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                    highp float _14166 = (-1.0) / _14165;
                    highp vec2 _14337 = abs(_14071) - _14074;
                    highp vec2 _14340 = _14337 + vec2(_14156);
                    highp vec2 _14343 = max(_14340, vec2(0.0));
                    highp float _14348 = max(_14343.x, _14343.y);
                    highp float _32059 = 0.0;
                    if (_14348 > 9.9999997473787516355514526367188e-05)
                    {
                        highp vec2 _14355 = _14343 / vec2(_14348);
                        _32059 = _14348 * exp2(((-1.0) * _14165) * log2(max(exp2(_14166 * log2(max(_14355.x, 9.9999997473787516355514526367188e-05))) + exp2(_14166 * log2(max(_14355.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                    }
                    else
                    {
                        _32059 = 0.0;
                    }
                    highp float _14175 = min(_14152 * 1.52799999713897705078125, _14146);
                    highp float _14184 = log2(clamp(1.0 - (0.292893230915069580078125 * (_14152 / max(_14175, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                    highp float _14185 = (-1.0) / _14184;
                    highp vec2 _14424 = _14337 + vec2(_14175);
                    highp vec2 _14427 = max(_14424, vec2(0.0));
                    highp float _14432 = max(_14427.x, _14427.y);
                    highp float _32061 = 0.0;
                    if (_14432 > 9.9999997473787516355514526367188e-05)
                    {
                        highp vec2 _14439 = _14427 / vec2(_14432);
                        _32061 = _14432 * exp2(((-1.0) * _14184) * log2(max(exp2(_14185 * log2(max(_14439.x, 9.9999997473787516355514526367188e-05))) + exp2(_14185 * log2(max(_14439.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                    }
                    else
                    {
                        _32061 = 0.0;
                    }
                    _32063 = mix((min(max(_14340.x, _14340.y), 0.0) + _32059) - _14156, (min(max(_14424.x, _14424.y), 0.0) + _32061) - _14175, smoothstep(-2.0, 2.0, _14071.y));
                    break;
                } while(false);
                _32064 = _32063;
                break;
            }
            else
            {
                if (uShapeData[7] == 2.0)
                {
                    highp vec2 _14084 = _1216 - _14037;
                    highp vec2 _14499 = max(_14042 * vec2(0.5), vec2(9.9999997473787516355514526367188e-05));
                    highp float _14510 = length(_14084 * (vec2(1.0) / _14499));
                    _32064 = (_14510 * (_14510 - 1.0)) / max(length(_14084 * (vec2(1.0) / (_14499 * _14499))), 9.9999997473787516355514526367188e-05);
                    break;
                }
                else
                {
                    if (uShapeData[7] == 3.0)
                    {
                        highp vec2 _14095 = _1216 - _14037;
                        highp vec2 _14098 = _14042 * vec2(0.5);
                        highp float _14557 = min(_14098.x, _14098.y);
                        highp float _14560 = min(uShapeData[12], _14557);
                        highp vec2 _14564 = abs(_14095) - _14098;
                        highp vec2 _14567 = _14564 + vec2(_14560);
                        highp float _14592 = min(uShapeData[13], _14557);
                        highp vec2 _14599 = _14564 + vec2(_14592);
                        _32064 = mix((min(max(_14567.x, _14567.y), 0.0) + length(max(_14567, vec2(0.0)))) - _14560, (min(max(_14599.x, _14599.y), 0.0) + length(max(_14599, vec2(0.0)))) - _14592, smoothstep(-2.0, 2.0, _14095.y));
                        break;
                    }
                }
            }
            _32064 = 0.0;
            break;
        } while(false);
        highp float _14622 = max(uOpticalProps.w - abs(_32058 - _32064), 0.0);
        highp float _14631 = max(uOpticalProps.w, 9.9999997473787516355514526367188e-06);
        highp float _14633 = min(_32058, _32064) - (((_14622 * _14622) * 0.25) / _14631);
        highp float _14643 = max(uOpticalProps.w - abs(_32064 - _32058), 0.0);
        if (_1190 == 2)
        {
            _32131 = mix(_14633, min(_32064, _32058) - (((_14643 * _14643) * 0.25) / _14631), 0.5);
            break;
        }
        highp vec2 _14667 = vec2(uShapeData[15], uShapeData[16]);
        highp vec2 _14672 = vec2(uShapeData[17], uShapeData[18]);
        highp float _32070 = 0.0;
        do
        {
            if (uShapeData[14] == 1.0)
            {
                highp vec2 _14701 = _1216 - _14667;
                highp vec2 _14704 = _14672 * vec2(0.5);
                highp float _32069 = 0.0;
                do
                {
                    if (uShapeData[19] == uShapeData[20])
                    {
                        highp float _14844 = min(_14704.x, _14704.y);
                        highp float _14847 = min(uShapeData[19], _14844);
                        highp float _14851 = min(_14847 * 1.52799999713897705078125, _14844);
                        highp float _14860 = log2(clamp(1.0 - (0.292893230915069580078125 * (_14847 / max(_14851, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                        highp float _14861 = (-1.0) / _14860;
                        highp vec2 _14886 = (abs(_14701) - _14704) + vec2(_14851);
                        highp vec2 _14889 = max(_14886, vec2(0.0));
                        highp float _14894 = max(_14889.x, _14889.y);
                        highp float _32068 = 0.0;
                        if (_14894 > 9.9999997473787516355514526367188e-05)
                        {
                            highp vec2 _14901 = _14889 / vec2(_14894);
                            _32068 = _14894 * exp2(((-1.0) * _14860) * log2(max(exp2(_14861 * log2(max(_14901.x, 9.9999997473787516355514526367188e-05))) + exp2(_14861 * log2(max(_14901.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                        }
                        else
                        {
                            _32068 = 0.0;
                        }
                        _32069 = (min(max(_14886.x, _14886.y), 0.0) + _32068) - _14851;
                        break;
                    }
                    highp float _14776 = min(_14704.x, _14704.y);
                    highp float _14779 = min(uShapeData[19], _14776);
                    highp float _14782 = min(uShapeData[20], _14776);
                    highp float _14786 = min(_14779 * 1.52799999713897705078125, _14776);
                    highp float _14795 = log2(clamp(1.0 - (0.292893230915069580078125 * (_14779 / max(_14786, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                    highp float _14796 = (-1.0) / _14795;
                    highp vec2 _14967 = abs(_14701) - _14704;
                    highp vec2 _14970 = _14967 + vec2(_14786);
                    highp vec2 _14973 = max(_14970, vec2(0.0));
                    highp float _14978 = max(_14973.x, _14973.y);
                    highp float _32065 = 0.0;
                    if (_14978 > 9.9999997473787516355514526367188e-05)
                    {
                        highp vec2 _14985 = _14973 / vec2(_14978);
                        _32065 = _14978 * exp2(((-1.0) * _14795) * log2(max(exp2(_14796 * log2(max(_14985.x, 9.9999997473787516355514526367188e-05))) + exp2(_14796 * log2(max(_14985.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                    }
                    else
                    {
                        _32065 = 0.0;
                    }
                    highp float _14805 = min(_14782 * 1.52799999713897705078125, _14776);
                    highp float _14814 = log2(clamp(1.0 - (0.292893230915069580078125 * (_14782 / max(_14805, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                    highp float _14815 = (-1.0) / _14814;
                    highp vec2 _15054 = _14967 + vec2(_14805);
                    highp vec2 _15057 = max(_15054, vec2(0.0));
                    highp float _15062 = max(_15057.x, _15057.y);
                    highp float _32067 = 0.0;
                    if (_15062 > 9.9999997473787516355514526367188e-05)
                    {
                        highp vec2 _15069 = _15057 / vec2(_15062);
                        _32067 = _15062 * exp2(((-1.0) * _14814) * log2(max(exp2(_14815 * log2(max(_15069.x, 9.9999997473787516355514526367188e-05))) + exp2(_14815 * log2(max(_15069.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                    }
                    else
                    {
                        _32067 = 0.0;
                    }
                    _32069 = mix((min(max(_14970.x, _14970.y), 0.0) + _32065) - _14786, (min(max(_15054.x, _15054.y), 0.0) + _32067) - _14805, smoothstep(-2.0, 2.0, _14701.y));
                    break;
                } while(false);
                _32070 = _32069;
                break;
            }
            else
            {
                if (uShapeData[14] == 2.0)
                {
                    highp vec2 _14714 = _1216 - _14667;
                    highp vec2 _15129 = max(_14672 * vec2(0.5), vec2(9.9999997473787516355514526367188e-05));
                    highp float _15140 = length(_14714 * (vec2(1.0) / _15129));
                    _32070 = (_15140 * (_15140 - 1.0)) / max(length(_14714 * (vec2(1.0) / (_15129 * _15129))), 9.9999997473787516355514526367188e-05);
                    break;
                }
                else
                {
                    if (uShapeData[14] == 3.0)
                    {
                        highp vec2 _14725 = _1216 - _14667;
                        highp vec2 _14728 = _14672 * vec2(0.5);
                        highp float _15187 = min(_14728.x, _14728.y);
                        highp float _15190 = min(uShapeData[19], _15187);
                        highp vec2 _15194 = abs(_14725) - _14728;
                        highp vec2 _15197 = _15194 + vec2(_15190);
                        highp float _15222 = min(uShapeData[20], _15187);
                        highp vec2 _15229 = _15194 + vec2(_15222);
                        _32070 = mix((min(max(_15197.x, _15197.y), 0.0) + length(max(_15197, vec2(0.0)))) - _15190, (min(max(_15229.x, _15229.y), 0.0) + length(max(_15229, vec2(0.0)))) - _15222, smoothstep(-2.0, 2.0, _14725.y));
                        break;
                    }
                }
            }
            _32070 = 0.0;
            break;
        } while(false);
        highp float _15252 = max(uOpticalProps.w - abs(_14633 - _32070), 0.0);
        highp float _15263 = min(_14633, _32070) - (((_15252 * _15252) * 0.25) / _14631);
        highp float _15273 = max(uOpticalProps.w - abs(_32070 - _32064), 0.0);
        highp float _15284 = min(_32070, _32064) - (((_15273 * _15273) * 0.25) / _14631);
        highp float _15294 = max(uOpticalProps.w - abs(_15284 - _32058), 0.0);
        if (_1190 == 3)
        {
            _32131 = mix(_15263, min(_15284, _32058) - (((_15294 * _15294) * 0.25) / _14631), 0.5);
            break;
        }
        highp vec2 _15318 = vec2(uShapeData[22], uShapeData[23]);
        highp vec2 _15323 = vec2(uShapeData[24], uShapeData[25]);
        highp float _32081 = 0.0;
        do
        {
            if (uShapeData[21] == 1.0)
            {
                highp vec2 _15352 = _1216 - _15318;
                highp vec2 _15355 = _15323 * vec2(0.5);
                highp float _32080 = 0.0;
                do
                {
                    if (uShapeData[26] == uShapeData[27])
                    {
                        highp float _15495 = min(_15355.x, _15355.y);
                        highp float _15498 = min(uShapeData[26], _15495);
                        highp float _15502 = min(_15498 * 1.52799999713897705078125, _15495);
                        highp float _15511 = log2(clamp(1.0 - (0.292893230915069580078125 * (_15498 / max(_15502, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                        highp float _15512 = (-1.0) / _15511;
                        highp vec2 _15537 = (abs(_15352) - _15355) + vec2(_15502);
                        highp vec2 _15540 = max(_15537, vec2(0.0));
                        highp float _15545 = max(_15540.x, _15540.y);
                        highp float _32079 = 0.0;
                        if (_15545 > 9.9999997473787516355514526367188e-05)
                        {
                            highp vec2 _15552 = _15540 / vec2(_15545);
                            _32079 = _15545 * exp2(((-1.0) * _15511) * log2(max(exp2(_15512 * log2(max(_15552.x, 9.9999997473787516355514526367188e-05))) + exp2(_15512 * log2(max(_15552.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                        }
                        else
                        {
                            _32079 = 0.0;
                        }
                        _32080 = (min(max(_15537.x, _15537.y), 0.0) + _32079) - _15502;
                        break;
                    }
                    highp float _15427 = min(_15355.x, _15355.y);
                    highp float _15430 = min(uShapeData[26], _15427);
                    highp float _15433 = min(uShapeData[27], _15427);
                    highp float _15437 = min(_15430 * 1.52799999713897705078125, _15427);
                    highp float _15446 = log2(clamp(1.0 - (0.292893230915069580078125 * (_15430 / max(_15437, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                    highp float _15447 = (-1.0) / _15446;
                    highp vec2 _15618 = abs(_15352) - _15355;
                    highp vec2 _15621 = _15618 + vec2(_15437);
                    highp vec2 _15624 = max(_15621, vec2(0.0));
                    highp float _15629 = max(_15624.x, _15624.y);
                    highp float _32076 = 0.0;
                    if (_15629 > 9.9999997473787516355514526367188e-05)
                    {
                        highp vec2 _15636 = _15624 / vec2(_15629);
                        _32076 = _15629 * exp2(((-1.0) * _15446) * log2(max(exp2(_15447 * log2(max(_15636.x, 9.9999997473787516355514526367188e-05))) + exp2(_15447 * log2(max(_15636.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                    }
                    else
                    {
                        _32076 = 0.0;
                    }
                    highp float _15456 = min(_15433 * 1.52799999713897705078125, _15427);
                    highp float _15465 = log2(clamp(1.0 - (0.292893230915069580078125 * (_15433 / max(_15456, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                    highp float _15466 = (-1.0) / _15465;
                    highp vec2 _15705 = _15618 + vec2(_15456);
                    highp vec2 _15708 = max(_15705, vec2(0.0));
                    highp float _15713 = max(_15708.x, _15708.y);
                    highp float _32078 = 0.0;
                    if (_15713 > 9.9999997473787516355514526367188e-05)
                    {
                        highp vec2 _15720 = _15708 / vec2(_15713);
                        _32078 = _15713 * exp2(((-1.0) * _15465) * log2(max(exp2(_15466 * log2(max(_15720.x, 9.9999997473787516355514526367188e-05))) + exp2(_15466 * log2(max(_15720.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                    }
                    else
                    {
                        _32078 = 0.0;
                    }
                    _32080 = mix((min(max(_15621.x, _15621.y), 0.0) + _32076) - _15437, (min(max(_15705.x, _15705.y), 0.0) + _32078) - _15456, smoothstep(-2.0, 2.0, _15352.y));
                    break;
                } while(false);
                _32081 = _32080;
                break;
            }
            else
            {
                if (uShapeData[21] == 2.0)
                {
                    highp vec2 _15365 = _1216 - _15318;
                    highp vec2 _15780 = max(_15323 * vec2(0.5), vec2(9.9999997473787516355514526367188e-05));
                    highp float _15791 = length(_15365 * (vec2(1.0) / _15780));
                    _32081 = (_15791 * (_15791 - 1.0)) / max(length(_15365 * (vec2(1.0) / (_15780 * _15780))), 9.9999997473787516355514526367188e-05);
                    break;
                }
                else
                {
                    if (uShapeData[21] == 3.0)
                    {
                        highp vec2 _15376 = _1216 - _15318;
                        highp vec2 _15379 = _15323 * vec2(0.5);
                        highp float _15838 = min(_15379.x, _15379.y);
                        highp float _15841 = min(uShapeData[26], _15838);
                        highp vec2 _15845 = abs(_15376) - _15379;
                        highp vec2 _15848 = _15845 + vec2(_15841);
                        highp float _15873 = min(uShapeData[27], _15838);
                        highp vec2 _15880 = _15845 + vec2(_15873);
                        _32081 = mix((min(max(_15848.x, _15848.y), 0.0) + length(max(_15848, vec2(0.0)))) - _15841, (min(max(_15880.x, _15880.y), 0.0) + length(max(_15880, vec2(0.0)))) - _15873, smoothstep(-2.0, 2.0, _15376.y));
                        break;
                    }
                }
            }
            _32081 = 0.0;
            break;
        } while(false);
        highp float _15903 = max(uOpticalProps.w - abs(_15263 - _32081), 0.0);
        highp float _15914 = min(_15263, _32081) - (((_15903 * _15903) * 0.25) / _14631);
        highp float _15924 = max(uOpticalProps.w - abs(_32081 - _32070), 0.0);
        highp float _15935 = min(_32081, _32070) - (((_15924 * _15924) * 0.25) / _14631);
        highp float _15945 = max(uOpticalProps.w - abs(_15935 - _32064), 0.0);
        highp float _15956 = min(_15935, _32064) - (((_15945 * _15945) * 0.25) / _14631);
        highp float _15966 = max(uOpticalProps.w - abs(_15956 - _32058), 0.0);
        if (_1190 == 4)
        {
            _32131 = mix(_15914, min(_15956, _32058) - (((_15966 * _15966) * 0.25) / _14631), 0.5);
            break;
        }
        highp vec2 _15990 = vec2(uShapeData[29], uShapeData[30]);
        highp vec2 _15995 = vec2(uShapeData[31], uShapeData[32]);
        highp float _32092 = 0.0;
        do
        {
            if (uShapeData[28] == 1.0)
            {
                highp vec2 _16024 = _1216 - _15990;
                highp vec2 _16027 = _15995 * vec2(0.5);
                highp float _32091 = 0.0;
                do
                {
                    if (uShapeData[33] == uShapeData[34])
                    {
                        highp float _16167 = min(_16027.x, _16027.y);
                        highp float _16170 = min(uShapeData[33], _16167);
                        highp float _16174 = min(_16170 * 1.52799999713897705078125, _16167);
                        highp float _16183 = log2(clamp(1.0 - (0.292893230915069580078125 * (_16170 / max(_16174, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                        highp float _16184 = (-1.0) / _16183;
                        highp vec2 _16209 = (abs(_16024) - _16027) + vec2(_16174);
                        highp vec2 _16212 = max(_16209, vec2(0.0));
                        highp float _16217 = max(_16212.x, _16212.y);
                        highp float _32090 = 0.0;
                        if (_16217 > 9.9999997473787516355514526367188e-05)
                        {
                            highp vec2 _16224 = _16212 / vec2(_16217);
                            _32090 = _16217 * exp2(((-1.0) * _16183) * log2(max(exp2(_16184 * log2(max(_16224.x, 9.9999997473787516355514526367188e-05))) + exp2(_16184 * log2(max(_16224.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                        }
                        else
                        {
                            _32090 = 0.0;
                        }
                        _32091 = (min(max(_16209.x, _16209.y), 0.0) + _32090) - _16174;
                        break;
                    }
                    highp float _16099 = min(_16027.x, _16027.y);
                    highp float _16102 = min(uShapeData[33], _16099);
                    highp float _16105 = min(uShapeData[34], _16099);
                    highp float _16109 = min(_16102 * 1.52799999713897705078125, _16099);
                    highp float _16118 = log2(clamp(1.0 - (0.292893230915069580078125 * (_16102 / max(_16109, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                    highp float _16119 = (-1.0) / _16118;
                    highp vec2 _16290 = abs(_16024) - _16027;
                    highp vec2 _16293 = _16290 + vec2(_16109);
                    highp vec2 _16296 = max(_16293, vec2(0.0));
                    highp float _16301 = max(_16296.x, _16296.y);
                    highp float _32087 = 0.0;
                    if (_16301 > 9.9999997473787516355514526367188e-05)
                    {
                        highp vec2 _16308 = _16296 / vec2(_16301);
                        _32087 = _16301 * exp2(((-1.0) * _16118) * log2(max(exp2(_16119 * log2(max(_16308.x, 9.9999997473787516355514526367188e-05))) + exp2(_16119 * log2(max(_16308.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                    }
                    else
                    {
                        _32087 = 0.0;
                    }
                    highp float _16128 = min(_16105 * 1.52799999713897705078125, _16099);
                    highp float _16137 = log2(clamp(1.0 - (0.292893230915069580078125 * (_16105 / max(_16128, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                    highp float _16138 = (-1.0) / _16137;
                    highp vec2 _16377 = _16290 + vec2(_16128);
                    highp vec2 _16380 = max(_16377, vec2(0.0));
                    highp float _16385 = max(_16380.x, _16380.y);
                    highp float _32089 = 0.0;
                    if (_16385 > 9.9999997473787516355514526367188e-05)
                    {
                        highp vec2 _16392 = _16380 / vec2(_16385);
                        _32089 = _16385 * exp2(((-1.0) * _16137) * log2(max(exp2(_16138 * log2(max(_16392.x, 9.9999997473787516355514526367188e-05))) + exp2(_16138 * log2(max(_16392.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                    }
                    else
                    {
                        _32089 = 0.0;
                    }
                    _32091 = mix((min(max(_16293.x, _16293.y), 0.0) + _32087) - _16109, (min(max(_16377.x, _16377.y), 0.0) + _32089) - _16128, smoothstep(-2.0, 2.0, _16024.y));
                    break;
                } while(false);
                _32092 = _32091;
                break;
            }
            else
            {
                if (uShapeData[28] == 2.0)
                {
                    highp vec2 _16037 = _1216 - _15990;
                    highp vec2 _16452 = max(_15995 * vec2(0.5), vec2(9.9999997473787516355514526367188e-05));
                    highp float _16463 = length(_16037 * (vec2(1.0) / _16452));
                    _32092 = (_16463 * (_16463 - 1.0)) / max(length(_16037 * (vec2(1.0) / (_16452 * _16452))), 9.9999997473787516355514526367188e-05);
                    break;
                }
                else
                {
                    if (uShapeData[28] == 3.0)
                    {
                        highp vec2 _16048 = _1216 - _15990;
                        highp vec2 _16051 = _15995 * vec2(0.5);
                        highp float _16510 = min(_16051.x, _16051.y);
                        highp float _16513 = min(uShapeData[33], _16510);
                        highp vec2 _16517 = abs(_16048) - _16051;
                        highp vec2 _16520 = _16517 + vec2(_16513);
                        highp float _16545 = min(uShapeData[34], _16510);
                        highp vec2 _16552 = _16517 + vec2(_16545);
                        _32092 = mix((min(max(_16520.x, _16520.y), 0.0) + length(max(_16520, vec2(0.0)))) - _16513, (min(max(_16552.x, _16552.y), 0.0) + length(max(_16552, vec2(0.0)))) - _16545, smoothstep(-2.0, 2.0, _16048.y));
                        break;
                    }
                }
            }
            _32092 = 0.0;
            break;
        } while(false);
        highp float _16575 = max(uOpticalProps.w - abs(_15914 - _32092), 0.0);
        highp float _16586 = min(_15914, _32092) - (((_16575 * _16575) * 0.25) / _14631);
        highp float _16596 = max(uOpticalProps.w - abs(_32092 - _32081), 0.0);
        highp float _16607 = min(_32092, _32081) - (((_16596 * _16596) * 0.25) / _14631);
        highp float _16617 = max(uOpticalProps.w - abs(_16607 - _32070), 0.0);
        highp float _16628 = min(_16607, _32070) - (((_16617 * _16617) * 0.25) / _14631);
        highp float _16638 = max(uOpticalProps.w - abs(_16628 - _32064), 0.0);
        highp float _16649 = min(_16628, _32064) - (((_16638 * _16638) * 0.25) / _14631);
        highp float _16659 = max(uOpticalProps.w - abs(_16649 - _32058), 0.0);
        if (_1190 == 5)
        {
            _32131 = mix(_16586, min(_16649, _32058) - (((_16659 * _16659) * 0.25) / _14631), 0.5);
            break;
        }
        highp vec2 _16683 = vec2(uShapeData[36], uShapeData[37]);
        highp vec2 _16688 = vec2(uShapeData[38], uShapeData[39]);
        highp float _32103 = 0.0;
        do
        {
            if (uShapeData[35] == 1.0)
            {
                highp vec2 _16717 = _1216 - _16683;
                highp vec2 _16720 = _16688 * vec2(0.5);
                highp float _32102 = 0.0;
                do
                {
                    if (uShapeData[40] == uShapeData[41])
                    {
                        highp float _16860 = min(_16720.x, _16720.y);
                        highp float _16863 = min(uShapeData[40], _16860);
                        highp float _16867 = min(_16863 * 1.52799999713897705078125, _16860);
                        highp float _16876 = log2(clamp(1.0 - (0.292893230915069580078125 * (_16863 / max(_16867, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                        highp float _16877 = (-1.0) / _16876;
                        highp vec2 _16902 = (abs(_16717) - _16720) + vec2(_16867);
                        highp vec2 _16905 = max(_16902, vec2(0.0));
                        highp float _16910 = max(_16905.x, _16905.y);
                        highp float _32101 = 0.0;
                        if (_16910 > 9.9999997473787516355514526367188e-05)
                        {
                            highp vec2 _16917 = _16905 / vec2(_16910);
                            _32101 = _16910 * exp2(((-1.0) * _16876) * log2(max(exp2(_16877 * log2(max(_16917.x, 9.9999997473787516355514526367188e-05))) + exp2(_16877 * log2(max(_16917.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                        }
                        else
                        {
                            _32101 = 0.0;
                        }
                        _32102 = (min(max(_16902.x, _16902.y), 0.0) + _32101) - _16867;
                        break;
                    }
                    highp float _16792 = min(_16720.x, _16720.y);
                    highp float _16795 = min(uShapeData[40], _16792);
                    highp float _16798 = min(uShapeData[41], _16792);
                    highp float _16802 = min(_16795 * 1.52799999713897705078125, _16792);
                    highp float _16811 = log2(clamp(1.0 - (0.292893230915069580078125 * (_16795 / max(_16802, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                    highp float _16812 = (-1.0) / _16811;
                    highp vec2 _16983 = abs(_16717) - _16720;
                    highp vec2 _16986 = _16983 + vec2(_16802);
                    highp vec2 _16989 = max(_16986, vec2(0.0));
                    highp float _16994 = max(_16989.x, _16989.y);
                    highp float _32098 = 0.0;
                    if (_16994 > 9.9999997473787516355514526367188e-05)
                    {
                        highp vec2 _17001 = _16989 / vec2(_16994);
                        _32098 = _16994 * exp2(((-1.0) * _16811) * log2(max(exp2(_16812 * log2(max(_17001.x, 9.9999997473787516355514526367188e-05))) + exp2(_16812 * log2(max(_17001.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                    }
                    else
                    {
                        _32098 = 0.0;
                    }
                    highp float _16821 = min(_16798 * 1.52799999713897705078125, _16792);
                    highp float _16830 = log2(clamp(1.0 - (0.292893230915069580078125 * (_16798 / max(_16821, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                    highp float _16831 = (-1.0) / _16830;
                    highp vec2 _17070 = _16983 + vec2(_16821);
                    highp vec2 _17073 = max(_17070, vec2(0.0));
                    highp float _17078 = max(_17073.x, _17073.y);
                    highp float _32100 = 0.0;
                    if (_17078 > 9.9999997473787516355514526367188e-05)
                    {
                        highp vec2 _17085 = _17073 / vec2(_17078);
                        _32100 = _17078 * exp2(((-1.0) * _16830) * log2(max(exp2(_16831 * log2(max(_17085.x, 9.9999997473787516355514526367188e-05))) + exp2(_16831 * log2(max(_17085.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                    }
                    else
                    {
                        _32100 = 0.0;
                    }
                    _32102 = mix((min(max(_16986.x, _16986.y), 0.0) + _32098) - _16802, (min(max(_17070.x, _17070.y), 0.0) + _32100) - _16821, smoothstep(-2.0, 2.0, _16717.y));
                    break;
                } while(false);
                _32103 = _32102;
                break;
            }
            else
            {
                if (uShapeData[35] == 2.0)
                {
                    highp vec2 _16730 = _1216 - _16683;
                    highp vec2 _17145 = max(_16688 * vec2(0.5), vec2(9.9999997473787516355514526367188e-05));
                    highp float _17156 = length(_16730 * (vec2(1.0) / _17145));
                    _32103 = (_17156 * (_17156 - 1.0)) / max(length(_16730 * (vec2(1.0) / (_17145 * _17145))), 9.9999997473787516355514526367188e-05);
                    break;
                }
                else
                {
                    if (uShapeData[35] == 3.0)
                    {
                        highp vec2 _16741 = _1216 - _16683;
                        highp vec2 _16744 = _16688 * vec2(0.5);
                        highp float _17203 = min(_16744.x, _16744.y);
                        highp float _17206 = min(uShapeData[40], _17203);
                        highp vec2 _17210 = abs(_16741) - _16744;
                        highp vec2 _17213 = _17210 + vec2(_17206);
                        highp float _17238 = min(uShapeData[41], _17203);
                        highp vec2 _17245 = _17210 + vec2(_17238);
                        _32103 = mix((min(max(_17213.x, _17213.y), 0.0) + length(max(_17213, vec2(0.0)))) - _17206, (min(max(_17245.x, _17245.y), 0.0) + length(max(_17245, vec2(0.0)))) - _17238, smoothstep(-2.0, 2.0, _16741.y));
                        break;
                    }
                }
            }
            _32103 = 0.0;
            break;
        } while(false);
        highp float _17268 = max(uOpticalProps.w - abs(_16586 - _32103), 0.0);
        highp float _17279 = min(_16586, _32103) - (((_17268 * _17268) * 0.25) / _14631);
        highp float _17289 = max(uOpticalProps.w - abs(_32103 - _32092), 0.0);
        highp float _17300 = min(_32103, _32092) - (((_17289 * _17289) * 0.25) / _14631);
        highp float _17310 = max(uOpticalProps.w - abs(_17300 - _32081), 0.0);
        highp float _17321 = min(_17300, _32081) - (((_17310 * _17310) * 0.25) / _14631);
        highp float _17331 = max(uOpticalProps.w - abs(_17321 - _32070), 0.0);
        highp float _17342 = min(_17321, _32070) - (((_17331 * _17331) * 0.25) / _14631);
        highp float _17352 = max(uOpticalProps.w - abs(_17342 - _32064), 0.0);
        highp float _17363 = min(_17342, _32064) - (((_17352 * _17352) * 0.25) / _14631);
        highp float _17373 = max(uOpticalProps.w - abs(_17363 - _32058), 0.0);
        if (_1190 == 6)
        {
            _32131 = mix(_17279, min(_17363, _32058) - (((_17373 * _17373) * 0.25) / _14631), 0.5);
            break;
        }
        highp vec2 _17397 = vec2(uShapeData[43], uShapeData[44]);
        highp vec2 _17402 = vec2(uShapeData[45], uShapeData[46]);
        highp float _32114 = 0.0;
        do
        {
            if (uShapeData[42] == 1.0)
            {
                highp vec2 _17431 = _1216 - _17397;
                highp vec2 _17434 = _17402 * vec2(0.5);
                highp float _32113 = 0.0;
                do
                {
                    if (uShapeData[47] == uShapeData[48])
                    {
                        highp float _17574 = min(_17434.x, _17434.y);
                        highp float _17577 = min(uShapeData[47], _17574);
                        highp float _17581 = min(_17577 * 1.52799999713897705078125, _17574);
                        highp float _17590 = log2(clamp(1.0 - (0.292893230915069580078125 * (_17577 / max(_17581, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                        highp float _17591 = (-1.0) / _17590;
                        highp vec2 _17616 = (abs(_17431) - _17434) + vec2(_17581);
                        highp vec2 _17619 = max(_17616, vec2(0.0));
                        highp float _17624 = max(_17619.x, _17619.y);
                        highp float _32112 = 0.0;
                        if (_17624 > 9.9999997473787516355514526367188e-05)
                        {
                            highp vec2 _17631 = _17619 / vec2(_17624);
                            _32112 = _17624 * exp2(((-1.0) * _17590) * log2(max(exp2(_17591 * log2(max(_17631.x, 9.9999997473787516355514526367188e-05))) + exp2(_17591 * log2(max(_17631.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                        }
                        else
                        {
                            _32112 = 0.0;
                        }
                        _32113 = (min(max(_17616.x, _17616.y), 0.0) + _32112) - _17581;
                        break;
                    }
                    highp float _17506 = min(_17434.x, _17434.y);
                    highp float _17509 = min(uShapeData[47], _17506);
                    highp float _17512 = min(uShapeData[48], _17506);
                    highp float _17516 = min(_17509 * 1.52799999713897705078125, _17506);
                    highp float _17525 = log2(clamp(1.0 - (0.292893230915069580078125 * (_17509 / max(_17516, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                    highp float _17526 = (-1.0) / _17525;
                    highp vec2 _17697 = abs(_17431) - _17434;
                    highp vec2 _17700 = _17697 + vec2(_17516);
                    highp vec2 _17703 = max(_17700, vec2(0.0));
                    highp float _17708 = max(_17703.x, _17703.y);
                    highp float _32109 = 0.0;
                    if (_17708 > 9.9999997473787516355514526367188e-05)
                    {
                        highp vec2 _17715 = _17703 / vec2(_17708);
                        _32109 = _17708 * exp2(((-1.0) * _17525) * log2(max(exp2(_17526 * log2(max(_17715.x, 9.9999997473787516355514526367188e-05))) + exp2(_17526 * log2(max(_17715.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                    }
                    else
                    {
                        _32109 = 0.0;
                    }
                    highp float _17535 = min(_17512 * 1.52799999713897705078125, _17506);
                    highp float _17544 = log2(clamp(1.0 - (0.292893230915069580078125 * (_17512 / max(_17535, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                    highp float _17545 = (-1.0) / _17544;
                    highp vec2 _17784 = _17697 + vec2(_17535);
                    highp vec2 _17787 = max(_17784, vec2(0.0));
                    highp float _17792 = max(_17787.x, _17787.y);
                    highp float _32111 = 0.0;
                    if (_17792 > 9.9999997473787516355514526367188e-05)
                    {
                        highp vec2 _17799 = _17787 / vec2(_17792);
                        _32111 = _17792 * exp2(((-1.0) * _17544) * log2(max(exp2(_17545 * log2(max(_17799.x, 9.9999997473787516355514526367188e-05))) + exp2(_17545 * log2(max(_17799.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                    }
                    else
                    {
                        _32111 = 0.0;
                    }
                    _32113 = mix((min(max(_17700.x, _17700.y), 0.0) + _32109) - _17516, (min(max(_17784.x, _17784.y), 0.0) + _32111) - _17535, smoothstep(-2.0, 2.0, _17431.y));
                    break;
                } while(false);
                _32114 = _32113;
                break;
            }
            else
            {
                if (uShapeData[42] == 2.0)
                {
                    highp vec2 _17444 = _1216 - _17397;
                    highp vec2 _17859 = max(_17402 * vec2(0.5), vec2(9.9999997473787516355514526367188e-05));
                    highp float _17870 = length(_17444 * (vec2(1.0) / _17859));
                    _32114 = (_17870 * (_17870 - 1.0)) / max(length(_17444 * (vec2(1.0) / (_17859 * _17859))), 9.9999997473787516355514526367188e-05);
                    break;
                }
                else
                {
                    if (uShapeData[42] == 3.0)
                    {
                        highp vec2 _17455 = _1216 - _17397;
                        highp vec2 _17458 = _17402 * vec2(0.5);
                        highp float _17917 = min(_17458.x, _17458.y);
                        highp float _17920 = min(uShapeData[47], _17917);
                        highp vec2 _17924 = abs(_17455) - _17458;
                        highp vec2 _17927 = _17924 + vec2(_17920);
                        highp float _17952 = min(uShapeData[48], _17917);
                        highp vec2 _17959 = _17924 + vec2(_17952);
                        _32114 = mix((min(max(_17927.x, _17927.y), 0.0) + length(max(_17927, vec2(0.0)))) - _17920, (min(max(_17959.x, _17959.y), 0.0) + length(max(_17959, vec2(0.0)))) - _17952, smoothstep(-2.0, 2.0, _17455.y));
                        break;
                    }
                }
            }
            _32114 = 0.0;
            break;
        } while(false);
        highp float _17982 = max(uOpticalProps.w - abs(_17279 - _32114), 0.0);
        highp float _17993 = min(_17279, _32114) - (((_17982 * _17982) * 0.25) / _14631);
        highp float _18003 = max(uOpticalProps.w - abs(_32114 - _32103), 0.0);
        highp float _18014 = min(_32114, _32103) - (((_18003 * _18003) * 0.25) / _14631);
        highp float _18024 = max(uOpticalProps.w - abs(_18014 - _32092), 0.0);
        highp float _18035 = min(_18014, _32092) - (((_18024 * _18024) * 0.25) / _14631);
        highp float _18045 = max(uOpticalProps.w - abs(_18035 - _32081), 0.0);
        highp float _18056 = min(_18035, _32081) - (((_18045 * _18045) * 0.25) / _14631);
        highp float _18066 = max(uOpticalProps.w - abs(_18056 - _32070), 0.0);
        highp float _18077 = min(_18056, _32070) - (((_18066 * _18066) * 0.25) / _14631);
        highp float _18087 = max(uOpticalProps.w - abs(_18077 - _32064), 0.0);
        highp float _18098 = min(_18077, _32064) - (((_18087 * _18087) * 0.25) / _14631);
        highp float _18108 = max(uOpticalProps.w - abs(_18098 - _32058), 0.0);
        if (_1190 == 7)
        {
            _32131 = mix(_17993, min(_18098, _32058) - (((_18108 * _18108) * 0.25) / _14631), 0.5);
            break;
        }
        highp vec2 _18132 = vec2(uShapeData[50], uShapeData[51]);
        highp vec2 _18137 = vec2(uShapeData[52], uShapeData[53]);
        highp float _32125 = 0.0;
        do
        {
            if (uShapeData[49] == 1.0)
            {
                highp vec2 _18166 = _1216 - _18132;
                highp vec2 _18169 = _18137 * vec2(0.5);
                highp float _32124 = 0.0;
                do
                {
                    if (uShapeData[54] == uShapeData[55])
                    {
                        highp float _18309 = min(_18169.x, _18169.y);
                        highp float _18312 = min(uShapeData[54], _18309);
                        highp float _18316 = min(_18312 * 1.52799999713897705078125, _18309);
                        highp float _18325 = log2(clamp(1.0 - (0.292893230915069580078125 * (_18312 / max(_18316, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                        highp float _18326 = (-1.0) / _18325;
                        highp vec2 _18351 = (abs(_18166) - _18169) + vec2(_18316);
                        highp vec2 _18354 = max(_18351, vec2(0.0));
                        highp float _18359 = max(_18354.x, _18354.y);
                        highp float _32123 = 0.0;
                        if (_18359 > 9.9999997473787516355514526367188e-05)
                        {
                            highp vec2 _18366 = _18354 / vec2(_18359);
                            _32123 = _18359 * exp2(((-1.0) * _18325) * log2(max(exp2(_18326 * log2(max(_18366.x, 9.9999997473787516355514526367188e-05))) + exp2(_18326 * log2(max(_18366.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                        }
                        else
                        {
                            _32123 = 0.0;
                        }
                        _32124 = (min(max(_18351.x, _18351.y), 0.0) + _32123) - _18316;
                        break;
                    }
                    highp float _18241 = min(_18169.x, _18169.y);
                    highp float _18244 = min(uShapeData[54], _18241);
                    highp float _18247 = min(uShapeData[55], _18241);
                    highp float _18251 = min(_18244 * 1.52799999713897705078125, _18241);
                    highp float _18260 = log2(clamp(1.0 - (0.292893230915069580078125 * (_18244 / max(_18251, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                    highp float _18261 = (-1.0) / _18260;
                    highp vec2 _18432 = abs(_18166) - _18169;
                    highp vec2 _18435 = _18432 + vec2(_18251);
                    highp vec2 _18438 = max(_18435, vec2(0.0));
                    highp float _18443 = max(_18438.x, _18438.y);
                    highp float _32120 = 0.0;
                    if (_18443 > 9.9999997473787516355514526367188e-05)
                    {
                        highp vec2 _18450 = _18438 / vec2(_18443);
                        _32120 = _18443 * exp2(((-1.0) * _18260) * log2(max(exp2(_18261 * log2(max(_18450.x, 9.9999997473787516355514526367188e-05))) + exp2(_18261 * log2(max(_18450.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                    }
                    else
                    {
                        _32120 = 0.0;
                    }
                    highp float _18270 = min(_18247 * 1.52799999713897705078125, _18241);
                    highp float _18279 = log2(clamp(1.0 - (0.292893230915069580078125 * (_18247 / max(_18270, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                    highp float _18280 = (-1.0) / _18279;
                    highp vec2 _18519 = _18432 + vec2(_18270);
                    highp vec2 _18522 = max(_18519, vec2(0.0));
                    highp float _18527 = max(_18522.x, _18522.y);
                    highp float _32122 = 0.0;
                    if (_18527 > 9.9999997473787516355514526367188e-05)
                    {
                        highp vec2 _18534 = _18522 / vec2(_18527);
                        _32122 = _18527 * exp2(((-1.0) * _18279) * log2(max(exp2(_18280 * log2(max(_18534.x, 9.9999997473787516355514526367188e-05))) + exp2(_18280 * log2(max(_18534.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                    }
                    else
                    {
                        _32122 = 0.0;
                    }
                    _32124 = mix((min(max(_18435.x, _18435.y), 0.0) + _32120) - _18251, (min(max(_18519.x, _18519.y), 0.0) + _32122) - _18270, smoothstep(-2.0, 2.0, _18166.y));
                    break;
                } while(false);
                _32125 = _32124;
                break;
            }
            else
            {
                if (uShapeData[49] == 2.0)
                {
                    highp vec2 _18179 = _1216 - _18132;
                    highp vec2 _18594 = max(_18137 * vec2(0.5), vec2(9.9999997473787516355514526367188e-05));
                    highp float _18605 = length(_18179 * (vec2(1.0) / _18594));
                    _32125 = (_18605 * (_18605 - 1.0)) / max(length(_18179 * (vec2(1.0) / (_18594 * _18594))), 9.9999997473787516355514526367188e-05);
                    break;
                }
                else
                {
                    if (uShapeData[49] == 3.0)
                    {
                        highp vec2 _18190 = _1216 - _18132;
                        highp vec2 _18193 = _18137 * vec2(0.5);
                        highp float _18652 = min(_18193.x, _18193.y);
                        highp float _18655 = min(uShapeData[54], _18652);
                        highp vec2 _18659 = abs(_18190) - _18193;
                        highp vec2 _18662 = _18659 + vec2(_18655);
                        highp float _18687 = min(uShapeData[55], _18652);
                        highp vec2 _18694 = _18659 + vec2(_18687);
                        _32125 = mix((min(max(_18662.x, _18662.y), 0.0) + length(max(_18662, vec2(0.0)))) - _18655, (min(max(_18694.x, _18694.y), 0.0) + length(max(_18694, vec2(0.0)))) - _18687, smoothstep(-2.0, 2.0, _18190.y));
                        break;
                    }
                }
            }
            _32125 = 0.0;
            break;
        } while(false);
        highp float _18717 = max(uOpticalProps.w - abs(_17993 - _32125), 0.0);
        highp float _18728 = min(_17993, _32125) - (((_18717 * _18717) * 0.25) / _14631);
        highp float _18738 = max(uOpticalProps.w - abs(_32125 - _32114), 0.0);
        highp float _18749 = min(_32125, _32114) - (((_18738 * _18738) * 0.25) / _14631);
        highp float _18759 = max(uOpticalProps.w - abs(_18749 - _32103), 0.0);
        highp float _18770 = min(_18749, _32103) - (((_18759 * _18759) * 0.25) / _14631);
        highp float _18780 = max(uOpticalProps.w - abs(_18770 - _32092), 0.0);
        highp float _18791 = min(_18770, _32092) - (((_18780 * _18780) * 0.25) / _14631);
        highp float _18801 = max(uOpticalProps.w - abs(_18791 - _32081), 0.0);
        highp float _18812 = min(_18791, _32081) - (((_18801 * _18801) * 0.25) / _14631);
        highp float _18822 = max(uOpticalProps.w - abs(_18812 - _32070), 0.0);
        highp float _18833 = min(_18812, _32070) - (((_18822 * _18822) * 0.25) / _14631);
        highp float _18843 = max(uOpticalProps.w - abs(_18833 - _32064), 0.0);
        highp float _18854 = min(_18833, _32064) - (((_18843 * _18843) * 0.25) / _14631);
        highp float _18864 = max(uOpticalProps.w - abs(_18854 - _32058), 0.0);
        highp float _18875 = min(_18854, _32058) - (((_18864 * _18864) * 0.25) / _14631);
        if (_1190 == 8)
        {
            _32131 = mix(_18728, _18875, 0.5);
            break;
        }
        _32131 = mix(_18728, _18875, 0.5);
        break;
    } while(false);
    highp vec2 _1227 = vec2(0.0, _1199);
    highp vec2 _1228 = _fragCoord + _1227;
    highp float _32210 = 0.0;
    do
    {
        if (_1605)
        {
            _32210 = 1000000000.0;
            break;
        }
        highp vec2 _19256 = vec2(uShapeData[1], uShapeData[2]);
        highp vec2 _19261 = vec2(uShapeData[3], uShapeData[4]);
        highp float _32137 = 0.0;
        do
        {
            if (uShapeData[0] == 1.0)
            {
                highp vec2 _19290 = _1228 - _19256;
                highp vec2 _19293 = _19261 * vec2(0.5);
                highp float _32136 = 0.0;
                do
                {
                    if (uShapeData[5] == uShapeData[6])
                    {
                        highp float _19433 = min(_19293.x, _19293.y);
                        highp float _19436 = min(uShapeData[5], _19433);
                        highp float _19440 = min(_19436 * 1.52799999713897705078125, _19433);
                        highp float _19449 = log2(clamp(1.0 - (0.292893230915069580078125 * (_19436 / max(_19440, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                        highp float _19450 = (-1.0) / _19449;
                        highp vec2 _19475 = (abs(_19290) - _19293) + vec2(_19440);
                        highp vec2 _19478 = max(_19475, vec2(0.0));
                        highp float _19483 = max(_19478.x, _19478.y);
                        highp float _32135 = 0.0;
                        if (_19483 > 9.9999997473787516355514526367188e-05)
                        {
                            highp vec2 _19490 = _19478 / vec2(_19483);
                            _32135 = _19483 * exp2(((-1.0) * _19449) * log2(max(exp2(_19450 * log2(max(_19490.x, 9.9999997473787516355514526367188e-05))) + exp2(_19450 * log2(max(_19490.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                        }
                        else
                        {
                            _32135 = 0.0;
                        }
                        _32136 = (min(max(_19475.x, _19475.y), 0.0) + _32135) - _19440;
                        break;
                    }
                    highp float _19365 = min(_19293.x, _19293.y);
                    highp float _19368 = min(uShapeData[5], _19365);
                    highp float _19371 = min(uShapeData[6], _19365);
                    highp float _19375 = min(_19368 * 1.52799999713897705078125, _19365);
                    highp float _19384 = log2(clamp(1.0 - (0.292893230915069580078125 * (_19368 / max(_19375, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                    highp float _19385 = (-1.0) / _19384;
                    highp vec2 _19556 = abs(_19290) - _19293;
                    highp vec2 _19559 = _19556 + vec2(_19375);
                    highp vec2 _19562 = max(_19559, vec2(0.0));
                    highp float _19567 = max(_19562.x, _19562.y);
                    highp float _32132 = 0.0;
                    if (_19567 > 9.9999997473787516355514526367188e-05)
                    {
                        highp vec2 _19574 = _19562 / vec2(_19567);
                        _32132 = _19567 * exp2(((-1.0) * _19384) * log2(max(exp2(_19385 * log2(max(_19574.x, 9.9999997473787516355514526367188e-05))) + exp2(_19385 * log2(max(_19574.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                    }
                    else
                    {
                        _32132 = 0.0;
                    }
                    highp float _19394 = min(_19371 * 1.52799999713897705078125, _19365);
                    highp float _19403 = log2(clamp(1.0 - (0.292893230915069580078125 * (_19371 / max(_19394, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                    highp float _19404 = (-1.0) / _19403;
                    highp vec2 _19643 = _19556 + vec2(_19394);
                    highp vec2 _19646 = max(_19643, vec2(0.0));
                    highp float _19651 = max(_19646.x, _19646.y);
                    highp float _32134 = 0.0;
                    if (_19651 > 9.9999997473787516355514526367188e-05)
                    {
                        highp vec2 _19658 = _19646 / vec2(_19651);
                        _32134 = _19651 * exp2(((-1.0) * _19403) * log2(max(exp2(_19404 * log2(max(_19658.x, 9.9999997473787516355514526367188e-05))) + exp2(_19404 * log2(max(_19658.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                    }
                    else
                    {
                        _32134 = 0.0;
                    }
                    _32136 = mix((min(max(_19559.x, _19559.y), 0.0) + _32132) - _19375, (min(max(_19643.x, _19643.y), 0.0) + _32134) - _19394, smoothstep(-2.0, 2.0, _19290.y));
                    break;
                } while(false);
                _32137 = _32136;
                break;
            }
            else
            {
                if (uShapeData[0] == 2.0)
                {
                    highp vec2 _19303 = _1228 - _19256;
                    highp vec2 _19718 = max(_19261 * vec2(0.5), vec2(9.9999997473787516355514526367188e-05));
                    highp float _19729 = length(_19303 * (vec2(1.0) / _19718));
                    _32137 = (_19729 * (_19729 - 1.0)) / max(length(_19303 * (vec2(1.0) / (_19718 * _19718))), 9.9999997473787516355514526367188e-05);
                    break;
                }
                else
                {
                    if (uShapeData[0] == 3.0)
                    {
                        highp vec2 _19314 = _1228 - _19256;
                        highp vec2 _19317 = _19261 * vec2(0.5);
                        highp float _19776 = min(_19317.x, _19317.y);
                        highp float _19779 = min(uShapeData[5], _19776);
                        highp vec2 _19783 = abs(_19314) - _19317;
                        highp vec2 _19786 = _19783 + vec2(_19779);
                        highp float _19811 = min(uShapeData[6], _19776);
                        highp vec2 _19818 = _19783 + vec2(_19811);
                        _32137 = mix((min(max(_19786.x, _19786.y), 0.0) + length(max(_19786, vec2(0.0)))) - _19779, (min(max(_19818.x, _19818.y), 0.0) + length(max(_19818, vec2(0.0)))) - _19811, smoothstep(-2.0, 2.0, _19314.y));
                        break;
                    }
                }
            }
            _32137 = 0.0;
            break;
        } while(false);
        if (_1190 == 1)
        {
            _32210 = _32137;
            break;
        }
        highp vec2 _19844 = vec2(uShapeData[8], uShapeData[9]);
        highp vec2 _19849 = vec2(uShapeData[10], uShapeData[11]);
        highp float _32143 = 0.0;
        do
        {
            if (uShapeData[7] == 1.0)
            {
                highp vec2 _19878 = _1228 - _19844;
                highp vec2 _19881 = _19849 * vec2(0.5);
                highp float _32142 = 0.0;
                do
                {
                    if (uShapeData[12] == uShapeData[13])
                    {
                        highp float _20021 = min(_19881.x, _19881.y);
                        highp float _20024 = min(uShapeData[12], _20021);
                        highp float _20028 = min(_20024 * 1.52799999713897705078125, _20021);
                        highp float _20037 = log2(clamp(1.0 - (0.292893230915069580078125 * (_20024 / max(_20028, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                        highp float _20038 = (-1.0) / _20037;
                        highp vec2 _20063 = (abs(_19878) - _19881) + vec2(_20028);
                        highp vec2 _20066 = max(_20063, vec2(0.0));
                        highp float _20071 = max(_20066.x, _20066.y);
                        highp float _32141 = 0.0;
                        if (_20071 > 9.9999997473787516355514526367188e-05)
                        {
                            highp vec2 _20078 = _20066 / vec2(_20071);
                            _32141 = _20071 * exp2(((-1.0) * _20037) * log2(max(exp2(_20038 * log2(max(_20078.x, 9.9999997473787516355514526367188e-05))) + exp2(_20038 * log2(max(_20078.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                        }
                        else
                        {
                            _32141 = 0.0;
                        }
                        _32142 = (min(max(_20063.x, _20063.y), 0.0) + _32141) - _20028;
                        break;
                    }
                    highp float _19953 = min(_19881.x, _19881.y);
                    highp float _19956 = min(uShapeData[12], _19953);
                    highp float _19959 = min(uShapeData[13], _19953);
                    highp float _19963 = min(_19956 * 1.52799999713897705078125, _19953);
                    highp float _19972 = log2(clamp(1.0 - (0.292893230915069580078125 * (_19956 / max(_19963, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                    highp float _19973 = (-1.0) / _19972;
                    highp vec2 _20144 = abs(_19878) - _19881;
                    highp vec2 _20147 = _20144 + vec2(_19963);
                    highp vec2 _20150 = max(_20147, vec2(0.0));
                    highp float _20155 = max(_20150.x, _20150.y);
                    highp float _32138 = 0.0;
                    if (_20155 > 9.9999997473787516355514526367188e-05)
                    {
                        highp vec2 _20162 = _20150 / vec2(_20155);
                        _32138 = _20155 * exp2(((-1.0) * _19972) * log2(max(exp2(_19973 * log2(max(_20162.x, 9.9999997473787516355514526367188e-05))) + exp2(_19973 * log2(max(_20162.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                    }
                    else
                    {
                        _32138 = 0.0;
                    }
                    highp float _19982 = min(_19959 * 1.52799999713897705078125, _19953);
                    highp float _19991 = log2(clamp(1.0 - (0.292893230915069580078125 * (_19959 / max(_19982, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                    highp float _19992 = (-1.0) / _19991;
                    highp vec2 _20231 = _20144 + vec2(_19982);
                    highp vec2 _20234 = max(_20231, vec2(0.0));
                    highp float _20239 = max(_20234.x, _20234.y);
                    highp float _32140 = 0.0;
                    if (_20239 > 9.9999997473787516355514526367188e-05)
                    {
                        highp vec2 _20246 = _20234 / vec2(_20239);
                        _32140 = _20239 * exp2(((-1.0) * _19991) * log2(max(exp2(_19992 * log2(max(_20246.x, 9.9999997473787516355514526367188e-05))) + exp2(_19992 * log2(max(_20246.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                    }
                    else
                    {
                        _32140 = 0.0;
                    }
                    _32142 = mix((min(max(_20147.x, _20147.y), 0.0) + _32138) - _19963, (min(max(_20231.x, _20231.y), 0.0) + _32140) - _19982, smoothstep(-2.0, 2.0, _19878.y));
                    break;
                } while(false);
                _32143 = _32142;
                break;
            }
            else
            {
                if (uShapeData[7] == 2.0)
                {
                    highp vec2 _19891 = _1228 - _19844;
                    highp vec2 _20306 = max(_19849 * vec2(0.5), vec2(9.9999997473787516355514526367188e-05));
                    highp float _20317 = length(_19891 * (vec2(1.0) / _20306));
                    _32143 = (_20317 * (_20317 - 1.0)) / max(length(_19891 * (vec2(1.0) / (_20306 * _20306))), 9.9999997473787516355514526367188e-05);
                    break;
                }
                else
                {
                    if (uShapeData[7] == 3.0)
                    {
                        highp vec2 _19902 = _1228 - _19844;
                        highp vec2 _19905 = _19849 * vec2(0.5);
                        highp float _20364 = min(_19905.x, _19905.y);
                        highp float _20367 = min(uShapeData[12], _20364);
                        highp vec2 _20371 = abs(_19902) - _19905;
                        highp vec2 _20374 = _20371 + vec2(_20367);
                        highp float _20399 = min(uShapeData[13], _20364);
                        highp vec2 _20406 = _20371 + vec2(_20399);
                        _32143 = mix((min(max(_20374.x, _20374.y), 0.0) + length(max(_20374, vec2(0.0)))) - _20367, (min(max(_20406.x, _20406.y), 0.0) + length(max(_20406, vec2(0.0)))) - _20399, smoothstep(-2.0, 2.0, _19902.y));
                        break;
                    }
                }
            }
            _32143 = 0.0;
            break;
        } while(false);
        highp float _20429 = max(uOpticalProps.w - abs(_32137 - _32143), 0.0);
        highp float _20438 = max(uOpticalProps.w, 9.9999997473787516355514526367188e-06);
        highp float _20440 = min(_32137, _32143) - (((_20429 * _20429) * 0.25) / _20438);
        highp float _20450 = max(uOpticalProps.w - abs(_32143 - _32137), 0.0);
        if (_1190 == 2)
        {
            _32210 = mix(_20440, min(_32143, _32137) - (((_20450 * _20450) * 0.25) / _20438), 0.5);
            break;
        }
        highp vec2 _20474 = vec2(uShapeData[15], uShapeData[16]);
        highp vec2 _20479 = vec2(uShapeData[17], uShapeData[18]);
        highp float _32149 = 0.0;
        do
        {
            if (uShapeData[14] == 1.0)
            {
                highp vec2 _20508 = _1228 - _20474;
                highp vec2 _20511 = _20479 * vec2(0.5);
                highp float _32148 = 0.0;
                do
                {
                    if (uShapeData[19] == uShapeData[20])
                    {
                        highp float _20651 = min(_20511.x, _20511.y);
                        highp float _20654 = min(uShapeData[19], _20651);
                        highp float _20658 = min(_20654 * 1.52799999713897705078125, _20651);
                        highp float _20667 = log2(clamp(1.0 - (0.292893230915069580078125 * (_20654 / max(_20658, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                        highp float _20668 = (-1.0) / _20667;
                        highp vec2 _20693 = (abs(_20508) - _20511) + vec2(_20658);
                        highp vec2 _20696 = max(_20693, vec2(0.0));
                        highp float _20701 = max(_20696.x, _20696.y);
                        highp float _32147 = 0.0;
                        if (_20701 > 9.9999997473787516355514526367188e-05)
                        {
                            highp vec2 _20708 = _20696 / vec2(_20701);
                            _32147 = _20701 * exp2(((-1.0) * _20667) * log2(max(exp2(_20668 * log2(max(_20708.x, 9.9999997473787516355514526367188e-05))) + exp2(_20668 * log2(max(_20708.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                        }
                        else
                        {
                            _32147 = 0.0;
                        }
                        _32148 = (min(max(_20693.x, _20693.y), 0.0) + _32147) - _20658;
                        break;
                    }
                    highp float _20583 = min(_20511.x, _20511.y);
                    highp float _20586 = min(uShapeData[19], _20583);
                    highp float _20589 = min(uShapeData[20], _20583);
                    highp float _20593 = min(_20586 * 1.52799999713897705078125, _20583);
                    highp float _20602 = log2(clamp(1.0 - (0.292893230915069580078125 * (_20586 / max(_20593, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                    highp float _20603 = (-1.0) / _20602;
                    highp vec2 _20774 = abs(_20508) - _20511;
                    highp vec2 _20777 = _20774 + vec2(_20593);
                    highp vec2 _20780 = max(_20777, vec2(0.0));
                    highp float _20785 = max(_20780.x, _20780.y);
                    highp float _32144 = 0.0;
                    if (_20785 > 9.9999997473787516355514526367188e-05)
                    {
                        highp vec2 _20792 = _20780 / vec2(_20785);
                        _32144 = _20785 * exp2(((-1.0) * _20602) * log2(max(exp2(_20603 * log2(max(_20792.x, 9.9999997473787516355514526367188e-05))) + exp2(_20603 * log2(max(_20792.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                    }
                    else
                    {
                        _32144 = 0.0;
                    }
                    highp float _20612 = min(_20589 * 1.52799999713897705078125, _20583);
                    highp float _20621 = log2(clamp(1.0 - (0.292893230915069580078125 * (_20589 / max(_20612, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                    highp float _20622 = (-1.0) / _20621;
                    highp vec2 _20861 = _20774 + vec2(_20612);
                    highp vec2 _20864 = max(_20861, vec2(0.0));
                    highp float _20869 = max(_20864.x, _20864.y);
                    highp float _32146 = 0.0;
                    if (_20869 > 9.9999997473787516355514526367188e-05)
                    {
                        highp vec2 _20876 = _20864 / vec2(_20869);
                        _32146 = _20869 * exp2(((-1.0) * _20621) * log2(max(exp2(_20622 * log2(max(_20876.x, 9.9999997473787516355514526367188e-05))) + exp2(_20622 * log2(max(_20876.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                    }
                    else
                    {
                        _32146 = 0.0;
                    }
                    _32148 = mix((min(max(_20777.x, _20777.y), 0.0) + _32144) - _20593, (min(max(_20861.x, _20861.y), 0.0) + _32146) - _20612, smoothstep(-2.0, 2.0, _20508.y));
                    break;
                } while(false);
                _32149 = _32148;
                break;
            }
            else
            {
                if (uShapeData[14] == 2.0)
                {
                    highp vec2 _20521 = _1228 - _20474;
                    highp vec2 _20936 = max(_20479 * vec2(0.5), vec2(9.9999997473787516355514526367188e-05));
                    highp float _20947 = length(_20521 * (vec2(1.0) / _20936));
                    _32149 = (_20947 * (_20947 - 1.0)) / max(length(_20521 * (vec2(1.0) / (_20936 * _20936))), 9.9999997473787516355514526367188e-05);
                    break;
                }
                else
                {
                    if (uShapeData[14] == 3.0)
                    {
                        highp vec2 _20532 = _1228 - _20474;
                        highp vec2 _20535 = _20479 * vec2(0.5);
                        highp float _20994 = min(_20535.x, _20535.y);
                        highp float _20997 = min(uShapeData[19], _20994);
                        highp vec2 _21001 = abs(_20532) - _20535;
                        highp vec2 _21004 = _21001 + vec2(_20997);
                        highp float _21029 = min(uShapeData[20], _20994);
                        highp vec2 _21036 = _21001 + vec2(_21029);
                        _32149 = mix((min(max(_21004.x, _21004.y), 0.0) + length(max(_21004, vec2(0.0)))) - _20997, (min(max(_21036.x, _21036.y), 0.0) + length(max(_21036, vec2(0.0)))) - _21029, smoothstep(-2.0, 2.0, _20532.y));
                        break;
                    }
                }
            }
            _32149 = 0.0;
            break;
        } while(false);
        highp float _21059 = max(uOpticalProps.w - abs(_20440 - _32149), 0.0);
        highp float _21070 = min(_20440, _32149) - (((_21059 * _21059) * 0.25) / _20438);
        highp float _21080 = max(uOpticalProps.w - abs(_32149 - _32143), 0.0);
        highp float _21091 = min(_32149, _32143) - (((_21080 * _21080) * 0.25) / _20438);
        highp float _21101 = max(uOpticalProps.w - abs(_21091 - _32137), 0.0);
        if (_1190 == 3)
        {
            _32210 = mix(_21070, min(_21091, _32137) - (((_21101 * _21101) * 0.25) / _20438), 0.5);
            break;
        }
        highp vec2 _21125 = vec2(uShapeData[22], uShapeData[23]);
        highp vec2 _21130 = vec2(uShapeData[24], uShapeData[25]);
        highp float _32160 = 0.0;
        do
        {
            if (uShapeData[21] == 1.0)
            {
                highp vec2 _21159 = _1228 - _21125;
                highp vec2 _21162 = _21130 * vec2(0.5);
                highp float _32159 = 0.0;
                do
                {
                    if (uShapeData[26] == uShapeData[27])
                    {
                        highp float _21302 = min(_21162.x, _21162.y);
                        highp float _21305 = min(uShapeData[26], _21302);
                        highp float _21309 = min(_21305 * 1.52799999713897705078125, _21302);
                        highp float _21318 = log2(clamp(1.0 - (0.292893230915069580078125 * (_21305 / max(_21309, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                        highp float _21319 = (-1.0) / _21318;
                        highp vec2 _21344 = (abs(_21159) - _21162) + vec2(_21309);
                        highp vec2 _21347 = max(_21344, vec2(0.0));
                        highp float _21352 = max(_21347.x, _21347.y);
                        highp float _32158 = 0.0;
                        if (_21352 > 9.9999997473787516355514526367188e-05)
                        {
                            highp vec2 _21359 = _21347 / vec2(_21352);
                            _32158 = _21352 * exp2(((-1.0) * _21318) * log2(max(exp2(_21319 * log2(max(_21359.x, 9.9999997473787516355514526367188e-05))) + exp2(_21319 * log2(max(_21359.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                        }
                        else
                        {
                            _32158 = 0.0;
                        }
                        _32159 = (min(max(_21344.x, _21344.y), 0.0) + _32158) - _21309;
                        break;
                    }
                    highp float _21234 = min(_21162.x, _21162.y);
                    highp float _21237 = min(uShapeData[26], _21234);
                    highp float _21240 = min(uShapeData[27], _21234);
                    highp float _21244 = min(_21237 * 1.52799999713897705078125, _21234);
                    highp float _21253 = log2(clamp(1.0 - (0.292893230915069580078125 * (_21237 / max(_21244, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                    highp float _21254 = (-1.0) / _21253;
                    highp vec2 _21425 = abs(_21159) - _21162;
                    highp vec2 _21428 = _21425 + vec2(_21244);
                    highp vec2 _21431 = max(_21428, vec2(0.0));
                    highp float _21436 = max(_21431.x, _21431.y);
                    highp float _32155 = 0.0;
                    if (_21436 > 9.9999997473787516355514526367188e-05)
                    {
                        highp vec2 _21443 = _21431 / vec2(_21436);
                        _32155 = _21436 * exp2(((-1.0) * _21253) * log2(max(exp2(_21254 * log2(max(_21443.x, 9.9999997473787516355514526367188e-05))) + exp2(_21254 * log2(max(_21443.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                    }
                    else
                    {
                        _32155 = 0.0;
                    }
                    highp float _21263 = min(_21240 * 1.52799999713897705078125, _21234);
                    highp float _21272 = log2(clamp(1.0 - (0.292893230915069580078125 * (_21240 / max(_21263, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                    highp float _21273 = (-1.0) / _21272;
                    highp vec2 _21512 = _21425 + vec2(_21263);
                    highp vec2 _21515 = max(_21512, vec2(0.0));
                    highp float _21520 = max(_21515.x, _21515.y);
                    highp float _32157 = 0.0;
                    if (_21520 > 9.9999997473787516355514526367188e-05)
                    {
                        highp vec2 _21527 = _21515 / vec2(_21520);
                        _32157 = _21520 * exp2(((-1.0) * _21272) * log2(max(exp2(_21273 * log2(max(_21527.x, 9.9999997473787516355514526367188e-05))) + exp2(_21273 * log2(max(_21527.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                    }
                    else
                    {
                        _32157 = 0.0;
                    }
                    _32159 = mix((min(max(_21428.x, _21428.y), 0.0) + _32155) - _21244, (min(max(_21512.x, _21512.y), 0.0) + _32157) - _21263, smoothstep(-2.0, 2.0, _21159.y));
                    break;
                } while(false);
                _32160 = _32159;
                break;
            }
            else
            {
                if (uShapeData[21] == 2.0)
                {
                    highp vec2 _21172 = _1228 - _21125;
                    highp vec2 _21587 = max(_21130 * vec2(0.5), vec2(9.9999997473787516355514526367188e-05));
                    highp float _21598 = length(_21172 * (vec2(1.0) / _21587));
                    _32160 = (_21598 * (_21598 - 1.0)) / max(length(_21172 * (vec2(1.0) / (_21587 * _21587))), 9.9999997473787516355514526367188e-05);
                    break;
                }
                else
                {
                    if (uShapeData[21] == 3.0)
                    {
                        highp vec2 _21183 = _1228 - _21125;
                        highp vec2 _21186 = _21130 * vec2(0.5);
                        highp float _21645 = min(_21186.x, _21186.y);
                        highp float _21648 = min(uShapeData[26], _21645);
                        highp vec2 _21652 = abs(_21183) - _21186;
                        highp vec2 _21655 = _21652 + vec2(_21648);
                        highp float _21680 = min(uShapeData[27], _21645);
                        highp vec2 _21687 = _21652 + vec2(_21680);
                        _32160 = mix((min(max(_21655.x, _21655.y), 0.0) + length(max(_21655, vec2(0.0)))) - _21648, (min(max(_21687.x, _21687.y), 0.0) + length(max(_21687, vec2(0.0)))) - _21680, smoothstep(-2.0, 2.0, _21183.y));
                        break;
                    }
                }
            }
            _32160 = 0.0;
            break;
        } while(false);
        highp float _21710 = max(uOpticalProps.w - abs(_21070 - _32160), 0.0);
        highp float _21721 = min(_21070, _32160) - (((_21710 * _21710) * 0.25) / _20438);
        highp float _21731 = max(uOpticalProps.w - abs(_32160 - _32149), 0.0);
        highp float _21742 = min(_32160, _32149) - (((_21731 * _21731) * 0.25) / _20438);
        highp float _21752 = max(uOpticalProps.w - abs(_21742 - _32143), 0.0);
        highp float _21763 = min(_21742, _32143) - (((_21752 * _21752) * 0.25) / _20438);
        highp float _21773 = max(uOpticalProps.w - abs(_21763 - _32137), 0.0);
        if (_1190 == 4)
        {
            _32210 = mix(_21721, min(_21763, _32137) - (((_21773 * _21773) * 0.25) / _20438), 0.5);
            break;
        }
        highp vec2 _21797 = vec2(uShapeData[29], uShapeData[30]);
        highp vec2 _21802 = vec2(uShapeData[31], uShapeData[32]);
        highp float _32171 = 0.0;
        do
        {
            if (uShapeData[28] == 1.0)
            {
                highp vec2 _21831 = _1228 - _21797;
                highp vec2 _21834 = _21802 * vec2(0.5);
                highp float _32170 = 0.0;
                do
                {
                    if (uShapeData[33] == uShapeData[34])
                    {
                        highp float _21974 = min(_21834.x, _21834.y);
                        highp float _21977 = min(uShapeData[33], _21974);
                        highp float _21981 = min(_21977 * 1.52799999713897705078125, _21974);
                        highp float _21990 = log2(clamp(1.0 - (0.292893230915069580078125 * (_21977 / max(_21981, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                        highp float _21991 = (-1.0) / _21990;
                        highp vec2 _22016 = (abs(_21831) - _21834) + vec2(_21981);
                        highp vec2 _22019 = max(_22016, vec2(0.0));
                        highp float _22024 = max(_22019.x, _22019.y);
                        highp float _32169 = 0.0;
                        if (_22024 > 9.9999997473787516355514526367188e-05)
                        {
                            highp vec2 _22031 = _22019 / vec2(_22024);
                            _32169 = _22024 * exp2(((-1.0) * _21990) * log2(max(exp2(_21991 * log2(max(_22031.x, 9.9999997473787516355514526367188e-05))) + exp2(_21991 * log2(max(_22031.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                        }
                        else
                        {
                            _32169 = 0.0;
                        }
                        _32170 = (min(max(_22016.x, _22016.y), 0.0) + _32169) - _21981;
                        break;
                    }
                    highp float _21906 = min(_21834.x, _21834.y);
                    highp float _21909 = min(uShapeData[33], _21906);
                    highp float _21912 = min(uShapeData[34], _21906);
                    highp float _21916 = min(_21909 * 1.52799999713897705078125, _21906);
                    highp float _21925 = log2(clamp(1.0 - (0.292893230915069580078125 * (_21909 / max(_21916, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                    highp float _21926 = (-1.0) / _21925;
                    highp vec2 _22097 = abs(_21831) - _21834;
                    highp vec2 _22100 = _22097 + vec2(_21916);
                    highp vec2 _22103 = max(_22100, vec2(0.0));
                    highp float _22108 = max(_22103.x, _22103.y);
                    highp float _32166 = 0.0;
                    if (_22108 > 9.9999997473787516355514526367188e-05)
                    {
                        highp vec2 _22115 = _22103 / vec2(_22108);
                        _32166 = _22108 * exp2(((-1.0) * _21925) * log2(max(exp2(_21926 * log2(max(_22115.x, 9.9999997473787516355514526367188e-05))) + exp2(_21926 * log2(max(_22115.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                    }
                    else
                    {
                        _32166 = 0.0;
                    }
                    highp float _21935 = min(_21912 * 1.52799999713897705078125, _21906);
                    highp float _21944 = log2(clamp(1.0 - (0.292893230915069580078125 * (_21912 / max(_21935, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                    highp float _21945 = (-1.0) / _21944;
                    highp vec2 _22184 = _22097 + vec2(_21935);
                    highp vec2 _22187 = max(_22184, vec2(0.0));
                    highp float _22192 = max(_22187.x, _22187.y);
                    highp float _32168 = 0.0;
                    if (_22192 > 9.9999997473787516355514526367188e-05)
                    {
                        highp vec2 _22199 = _22187 / vec2(_22192);
                        _32168 = _22192 * exp2(((-1.0) * _21944) * log2(max(exp2(_21945 * log2(max(_22199.x, 9.9999997473787516355514526367188e-05))) + exp2(_21945 * log2(max(_22199.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                    }
                    else
                    {
                        _32168 = 0.0;
                    }
                    _32170 = mix((min(max(_22100.x, _22100.y), 0.0) + _32166) - _21916, (min(max(_22184.x, _22184.y), 0.0) + _32168) - _21935, smoothstep(-2.0, 2.0, _21831.y));
                    break;
                } while(false);
                _32171 = _32170;
                break;
            }
            else
            {
                if (uShapeData[28] == 2.0)
                {
                    highp vec2 _21844 = _1228 - _21797;
                    highp vec2 _22259 = max(_21802 * vec2(0.5), vec2(9.9999997473787516355514526367188e-05));
                    highp float _22270 = length(_21844 * (vec2(1.0) / _22259));
                    _32171 = (_22270 * (_22270 - 1.0)) / max(length(_21844 * (vec2(1.0) / (_22259 * _22259))), 9.9999997473787516355514526367188e-05);
                    break;
                }
                else
                {
                    if (uShapeData[28] == 3.0)
                    {
                        highp vec2 _21855 = _1228 - _21797;
                        highp vec2 _21858 = _21802 * vec2(0.5);
                        highp float _22317 = min(_21858.x, _21858.y);
                        highp float _22320 = min(uShapeData[33], _22317);
                        highp vec2 _22324 = abs(_21855) - _21858;
                        highp vec2 _22327 = _22324 + vec2(_22320);
                        highp float _22352 = min(uShapeData[34], _22317);
                        highp vec2 _22359 = _22324 + vec2(_22352);
                        _32171 = mix((min(max(_22327.x, _22327.y), 0.0) + length(max(_22327, vec2(0.0)))) - _22320, (min(max(_22359.x, _22359.y), 0.0) + length(max(_22359, vec2(0.0)))) - _22352, smoothstep(-2.0, 2.0, _21855.y));
                        break;
                    }
                }
            }
            _32171 = 0.0;
            break;
        } while(false);
        highp float _22382 = max(uOpticalProps.w - abs(_21721 - _32171), 0.0);
        highp float _22393 = min(_21721, _32171) - (((_22382 * _22382) * 0.25) / _20438);
        highp float _22403 = max(uOpticalProps.w - abs(_32171 - _32160), 0.0);
        highp float _22414 = min(_32171, _32160) - (((_22403 * _22403) * 0.25) / _20438);
        highp float _22424 = max(uOpticalProps.w - abs(_22414 - _32149), 0.0);
        highp float _22435 = min(_22414, _32149) - (((_22424 * _22424) * 0.25) / _20438);
        highp float _22445 = max(uOpticalProps.w - abs(_22435 - _32143), 0.0);
        highp float _22456 = min(_22435, _32143) - (((_22445 * _22445) * 0.25) / _20438);
        highp float _22466 = max(uOpticalProps.w - abs(_22456 - _32137), 0.0);
        if (_1190 == 5)
        {
            _32210 = mix(_22393, min(_22456, _32137) - (((_22466 * _22466) * 0.25) / _20438), 0.5);
            break;
        }
        highp vec2 _22490 = vec2(uShapeData[36], uShapeData[37]);
        highp vec2 _22495 = vec2(uShapeData[38], uShapeData[39]);
        highp float _32182 = 0.0;
        do
        {
            if (uShapeData[35] == 1.0)
            {
                highp vec2 _22524 = _1228 - _22490;
                highp vec2 _22527 = _22495 * vec2(0.5);
                highp float _32181 = 0.0;
                do
                {
                    if (uShapeData[40] == uShapeData[41])
                    {
                        highp float _22667 = min(_22527.x, _22527.y);
                        highp float _22670 = min(uShapeData[40], _22667);
                        highp float _22674 = min(_22670 * 1.52799999713897705078125, _22667);
                        highp float _22683 = log2(clamp(1.0 - (0.292893230915069580078125 * (_22670 / max(_22674, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                        highp float _22684 = (-1.0) / _22683;
                        highp vec2 _22709 = (abs(_22524) - _22527) + vec2(_22674);
                        highp vec2 _22712 = max(_22709, vec2(0.0));
                        highp float _22717 = max(_22712.x, _22712.y);
                        highp float _32180 = 0.0;
                        if (_22717 > 9.9999997473787516355514526367188e-05)
                        {
                            highp vec2 _22724 = _22712 / vec2(_22717);
                            _32180 = _22717 * exp2(((-1.0) * _22683) * log2(max(exp2(_22684 * log2(max(_22724.x, 9.9999997473787516355514526367188e-05))) + exp2(_22684 * log2(max(_22724.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                        }
                        else
                        {
                            _32180 = 0.0;
                        }
                        _32181 = (min(max(_22709.x, _22709.y), 0.0) + _32180) - _22674;
                        break;
                    }
                    highp float _22599 = min(_22527.x, _22527.y);
                    highp float _22602 = min(uShapeData[40], _22599);
                    highp float _22605 = min(uShapeData[41], _22599);
                    highp float _22609 = min(_22602 * 1.52799999713897705078125, _22599);
                    highp float _22618 = log2(clamp(1.0 - (0.292893230915069580078125 * (_22602 / max(_22609, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                    highp float _22619 = (-1.0) / _22618;
                    highp vec2 _22790 = abs(_22524) - _22527;
                    highp vec2 _22793 = _22790 + vec2(_22609);
                    highp vec2 _22796 = max(_22793, vec2(0.0));
                    highp float _22801 = max(_22796.x, _22796.y);
                    highp float _32177 = 0.0;
                    if (_22801 > 9.9999997473787516355514526367188e-05)
                    {
                        highp vec2 _22808 = _22796 / vec2(_22801);
                        _32177 = _22801 * exp2(((-1.0) * _22618) * log2(max(exp2(_22619 * log2(max(_22808.x, 9.9999997473787516355514526367188e-05))) + exp2(_22619 * log2(max(_22808.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                    }
                    else
                    {
                        _32177 = 0.0;
                    }
                    highp float _22628 = min(_22605 * 1.52799999713897705078125, _22599);
                    highp float _22637 = log2(clamp(1.0 - (0.292893230915069580078125 * (_22605 / max(_22628, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                    highp float _22638 = (-1.0) / _22637;
                    highp vec2 _22877 = _22790 + vec2(_22628);
                    highp vec2 _22880 = max(_22877, vec2(0.0));
                    highp float _22885 = max(_22880.x, _22880.y);
                    highp float _32179 = 0.0;
                    if (_22885 > 9.9999997473787516355514526367188e-05)
                    {
                        highp vec2 _22892 = _22880 / vec2(_22885);
                        _32179 = _22885 * exp2(((-1.0) * _22637) * log2(max(exp2(_22638 * log2(max(_22892.x, 9.9999997473787516355514526367188e-05))) + exp2(_22638 * log2(max(_22892.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                    }
                    else
                    {
                        _32179 = 0.0;
                    }
                    _32181 = mix((min(max(_22793.x, _22793.y), 0.0) + _32177) - _22609, (min(max(_22877.x, _22877.y), 0.0) + _32179) - _22628, smoothstep(-2.0, 2.0, _22524.y));
                    break;
                } while(false);
                _32182 = _32181;
                break;
            }
            else
            {
                if (uShapeData[35] == 2.0)
                {
                    highp vec2 _22537 = _1228 - _22490;
                    highp vec2 _22952 = max(_22495 * vec2(0.5), vec2(9.9999997473787516355514526367188e-05));
                    highp float _22963 = length(_22537 * (vec2(1.0) / _22952));
                    _32182 = (_22963 * (_22963 - 1.0)) / max(length(_22537 * (vec2(1.0) / (_22952 * _22952))), 9.9999997473787516355514526367188e-05);
                    break;
                }
                else
                {
                    if (uShapeData[35] == 3.0)
                    {
                        highp vec2 _22548 = _1228 - _22490;
                        highp vec2 _22551 = _22495 * vec2(0.5);
                        highp float _23010 = min(_22551.x, _22551.y);
                        highp float _23013 = min(uShapeData[40], _23010);
                        highp vec2 _23017 = abs(_22548) - _22551;
                        highp vec2 _23020 = _23017 + vec2(_23013);
                        highp float _23045 = min(uShapeData[41], _23010);
                        highp vec2 _23052 = _23017 + vec2(_23045);
                        _32182 = mix((min(max(_23020.x, _23020.y), 0.0) + length(max(_23020, vec2(0.0)))) - _23013, (min(max(_23052.x, _23052.y), 0.0) + length(max(_23052, vec2(0.0)))) - _23045, smoothstep(-2.0, 2.0, _22548.y));
                        break;
                    }
                }
            }
            _32182 = 0.0;
            break;
        } while(false);
        highp float _23075 = max(uOpticalProps.w - abs(_22393 - _32182), 0.0);
        highp float _23086 = min(_22393, _32182) - (((_23075 * _23075) * 0.25) / _20438);
        highp float _23096 = max(uOpticalProps.w - abs(_32182 - _32171), 0.0);
        highp float _23107 = min(_32182, _32171) - (((_23096 * _23096) * 0.25) / _20438);
        highp float _23117 = max(uOpticalProps.w - abs(_23107 - _32160), 0.0);
        highp float _23128 = min(_23107, _32160) - (((_23117 * _23117) * 0.25) / _20438);
        highp float _23138 = max(uOpticalProps.w - abs(_23128 - _32149), 0.0);
        highp float _23149 = min(_23128, _32149) - (((_23138 * _23138) * 0.25) / _20438);
        highp float _23159 = max(uOpticalProps.w - abs(_23149 - _32143), 0.0);
        highp float _23170 = min(_23149, _32143) - (((_23159 * _23159) * 0.25) / _20438);
        highp float _23180 = max(uOpticalProps.w - abs(_23170 - _32137), 0.0);
        if (_1190 == 6)
        {
            _32210 = mix(_23086, min(_23170, _32137) - (((_23180 * _23180) * 0.25) / _20438), 0.5);
            break;
        }
        highp vec2 _23204 = vec2(uShapeData[43], uShapeData[44]);
        highp vec2 _23209 = vec2(uShapeData[45], uShapeData[46]);
        highp float _32193 = 0.0;
        do
        {
            if (uShapeData[42] == 1.0)
            {
                highp vec2 _23238 = _1228 - _23204;
                highp vec2 _23241 = _23209 * vec2(0.5);
                highp float _32192 = 0.0;
                do
                {
                    if (uShapeData[47] == uShapeData[48])
                    {
                        highp float _23381 = min(_23241.x, _23241.y);
                        highp float _23384 = min(uShapeData[47], _23381);
                        highp float _23388 = min(_23384 * 1.52799999713897705078125, _23381);
                        highp float _23397 = log2(clamp(1.0 - (0.292893230915069580078125 * (_23384 / max(_23388, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                        highp float _23398 = (-1.0) / _23397;
                        highp vec2 _23423 = (abs(_23238) - _23241) + vec2(_23388);
                        highp vec2 _23426 = max(_23423, vec2(0.0));
                        highp float _23431 = max(_23426.x, _23426.y);
                        highp float _32191 = 0.0;
                        if (_23431 > 9.9999997473787516355514526367188e-05)
                        {
                            highp vec2 _23438 = _23426 / vec2(_23431);
                            _32191 = _23431 * exp2(((-1.0) * _23397) * log2(max(exp2(_23398 * log2(max(_23438.x, 9.9999997473787516355514526367188e-05))) + exp2(_23398 * log2(max(_23438.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                        }
                        else
                        {
                            _32191 = 0.0;
                        }
                        _32192 = (min(max(_23423.x, _23423.y), 0.0) + _32191) - _23388;
                        break;
                    }
                    highp float _23313 = min(_23241.x, _23241.y);
                    highp float _23316 = min(uShapeData[47], _23313);
                    highp float _23319 = min(uShapeData[48], _23313);
                    highp float _23323 = min(_23316 * 1.52799999713897705078125, _23313);
                    highp float _23332 = log2(clamp(1.0 - (0.292893230915069580078125 * (_23316 / max(_23323, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                    highp float _23333 = (-1.0) / _23332;
                    highp vec2 _23504 = abs(_23238) - _23241;
                    highp vec2 _23507 = _23504 + vec2(_23323);
                    highp vec2 _23510 = max(_23507, vec2(0.0));
                    highp float _23515 = max(_23510.x, _23510.y);
                    highp float _32188 = 0.0;
                    if (_23515 > 9.9999997473787516355514526367188e-05)
                    {
                        highp vec2 _23522 = _23510 / vec2(_23515);
                        _32188 = _23515 * exp2(((-1.0) * _23332) * log2(max(exp2(_23333 * log2(max(_23522.x, 9.9999997473787516355514526367188e-05))) + exp2(_23333 * log2(max(_23522.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                    }
                    else
                    {
                        _32188 = 0.0;
                    }
                    highp float _23342 = min(_23319 * 1.52799999713897705078125, _23313);
                    highp float _23351 = log2(clamp(1.0 - (0.292893230915069580078125 * (_23319 / max(_23342, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                    highp float _23352 = (-1.0) / _23351;
                    highp vec2 _23591 = _23504 + vec2(_23342);
                    highp vec2 _23594 = max(_23591, vec2(0.0));
                    highp float _23599 = max(_23594.x, _23594.y);
                    highp float _32190 = 0.0;
                    if (_23599 > 9.9999997473787516355514526367188e-05)
                    {
                        highp vec2 _23606 = _23594 / vec2(_23599);
                        _32190 = _23599 * exp2(((-1.0) * _23351) * log2(max(exp2(_23352 * log2(max(_23606.x, 9.9999997473787516355514526367188e-05))) + exp2(_23352 * log2(max(_23606.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                    }
                    else
                    {
                        _32190 = 0.0;
                    }
                    _32192 = mix((min(max(_23507.x, _23507.y), 0.0) + _32188) - _23323, (min(max(_23591.x, _23591.y), 0.0) + _32190) - _23342, smoothstep(-2.0, 2.0, _23238.y));
                    break;
                } while(false);
                _32193 = _32192;
                break;
            }
            else
            {
                if (uShapeData[42] == 2.0)
                {
                    highp vec2 _23251 = _1228 - _23204;
                    highp vec2 _23666 = max(_23209 * vec2(0.5), vec2(9.9999997473787516355514526367188e-05));
                    highp float _23677 = length(_23251 * (vec2(1.0) / _23666));
                    _32193 = (_23677 * (_23677 - 1.0)) / max(length(_23251 * (vec2(1.0) / (_23666 * _23666))), 9.9999997473787516355514526367188e-05);
                    break;
                }
                else
                {
                    if (uShapeData[42] == 3.0)
                    {
                        highp vec2 _23262 = _1228 - _23204;
                        highp vec2 _23265 = _23209 * vec2(0.5);
                        highp float _23724 = min(_23265.x, _23265.y);
                        highp float _23727 = min(uShapeData[47], _23724);
                        highp vec2 _23731 = abs(_23262) - _23265;
                        highp vec2 _23734 = _23731 + vec2(_23727);
                        highp float _23759 = min(uShapeData[48], _23724);
                        highp vec2 _23766 = _23731 + vec2(_23759);
                        _32193 = mix((min(max(_23734.x, _23734.y), 0.0) + length(max(_23734, vec2(0.0)))) - _23727, (min(max(_23766.x, _23766.y), 0.0) + length(max(_23766, vec2(0.0)))) - _23759, smoothstep(-2.0, 2.0, _23262.y));
                        break;
                    }
                }
            }
            _32193 = 0.0;
            break;
        } while(false);
        highp float _23789 = max(uOpticalProps.w - abs(_23086 - _32193), 0.0);
        highp float _23800 = min(_23086, _32193) - (((_23789 * _23789) * 0.25) / _20438);
        highp float _23810 = max(uOpticalProps.w - abs(_32193 - _32182), 0.0);
        highp float _23821 = min(_32193, _32182) - (((_23810 * _23810) * 0.25) / _20438);
        highp float _23831 = max(uOpticalProps.w - abs(_23821 - _32171), 0.0);
        highp float _23842 = min(_23821, _32171) - (((_23831 * _23831) * 0.25) / _20438);
        highp float _23852 = max(uOpticalProps.w - abs(_23842 - _32160), 0.0);
        highp float _23863 = min(_23842, _32160) - (((_23852 * _23852) * 0.25) / _20438);
        highp float _23873 = max(uOpticalProps.w - abs(_23863 - _32149), 0.0);
        highp float _23884 = min(_23863, _32149) - (((_23873 * _23873) * 0.25) / _20438);
        highp float _23894 = max(uOpticalProps.w - abs(_23884 - _32143), 0.0);
        highp float _23905 = min(_23884, _32143) - (((_23894 * _23894) * 0.25) / _20438);
        highp float _23915 = max(uOpticalProps.w - abs(_23905 - _32137), 0.0);
        if (_1190 == 7)
        {
            _32210 = mix(_23800, min(_23905, _32137) - (((_23915 * _23915) * 0.25) / _20438), 0.5);
            break;
        }
        highp vec2 _23939 = vec2(uShapeData[50], uShapeData[51]);
        highp vec2 _23944 = vec2(uShapeData[52], uShapeData[53]);
        highp float _32204 = 0.0;
        do
        {
            if (uShapeData[49] == 1.0)
            {
                highp vec2 _23973 = _1228 - _23939;
                highp vec2 _23976 = _23944 * vec2(0.5);
                highp float _32203 = 0.0;
                do
                {
                    if (uShapeData[54] == uShapeData[55])
                    {
                        highp float _24116 = min(_23976.x, _23976.y);
                        highp float _24119 = min(uShapeData[54], _24116);
                        highp float _24123 = min(_24119 * 1.52799999713897705078125, _24116);
                        highp float _24132 = log2(clamp(1.0 - (0.292893230915069580078125 * (_24119 / max(_24123, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                        highp float _24133 = (-1.0) / _24132;
                        highp vec2 _24158 = (abs(_23973) - _23976) + vec2(_24123);
                        highp vec2 _24161 = max(_24158, vec2(0.0));
                        highp float _24166 = max(_24161.x, _24161.y);
                        highp float _32202 = 0.0;
                        if (_24166 > 9.9999997473787516355514526367188e-05)
                        {
                            highp vec2 _24173 = _24161 / vec2(_24166);
                            _32202 = _24166 * exp2(((-1.0) * _24132) * log2(max(exp2(_24133 * log2(max(_24173.x, 9.9999997473787516355514526367188e-05))) + exp2(_24133 * log2(max(_24173.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                        }
                        else
                        {
                            _32202 = 0.0;
                        }
                        _32203 = (min(max(_24158.x, _24158.y), 0.0) + _32202) - _24123;
                        break;
                    }
                    highp float _24048 = min(_23976.x, _23976.y);
                    highp float _24051 = min(uShapeData[54], _24048);
                    highp float _24054 = min(uShapeData[55], _24048);
                    highp float _24058 = min(_24051 * 1.52799999713897705078125, _24048);
                    highp float _24067 = log2(clamp(1.0 - (0.292893230915069580078125 * (_24051 / max(_24058, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                    highp float _24068 = (-1.0) / _24067;
                    highp vec2 _24239 = abs(_23973) - _23976;
                    highp vec2 _24242 = _24239 + vec2(_24058);
                    highp vec2 _24245 = max(_24242, vec2(0.0));
                    highp float _24250 = max(_24245.x, _24245.y);
                    highp float _32199 = 0.0;
                    if (_24250 > 9.9999997473787516355514526367188e-05)
                    {
                        highp vec2 _24257 = _24245 / vec2(_24250);
                        _32199 = _24250 * exp2(((-1.0) * _24067) * log2(max(exp2(_24068 * log2(max(_24257.x, 9.9999997473787516355514526367188e-05))) + exp2(_24068 * log2(max(_24257.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                    }
                    else
                    {
                        _32199 = 0.0;
                    }
                    highp float _24077 = min(_24054 * 1.52799999713897705078125, _24048);
                    highp float _24086 = log2(clamp(1.0 - (0.292893230915069580078125 * (_24054 / max(_24077, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                    highp float _24087 = (-1.0) / _24086;
                    highp vec2 _24326 = _24239 + vec2(_24077);
                    highp vec2 _24329 = max(_24326, vec2(0.0));
                    highp float _24334 = max(_24329.x, _24329.y);
                    highp float _32201 = 0.0;
                    if (_24334 > 9.9999997473787516355514526367188e-05)
                    {
                        highp vec2 _24341 = _24329 / vec2(_24334);
                        _32201 = _24334 * exp2(((-1.0) * _24086) * log2(max(exp2(_24087 * log2(max(_24341.x, 9.9999997473787516355514526367188e-05))) + exp2(_24087 * log2(max(_24341.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                    }
                    else
                    {
                        _32201 = 0.0;
                    }
                    _32203 = mix((min(max(_24242.x, _24242.y), 0.0) + _32199) - _24058, (min(max(_24326.x, _24326.y), 0.0) + _32201) - _24077, smoothstep(-2.0, 2.0, _23973.y));
                    break;
                } while(false);
                _32204 = _32203;
                break;
            }
            else
            {
                if (uShapeData[49] == 2.0)
                {
                    highp vec2 _23986 = _1228 - _23939;
                    highp vec2 _24401 = max(_23944 * vec2(0.5), vec2(9.9999997473787516355514526367188e-05));
                    highp float _24412 = length(_23986 * (vec2(1.0) / _24401));
                    _32204 = (_24412 * (_24412 - 1.0)) / max(length(_23986 * (vec2(1.0) / (_24401 * _24401))), 9.9999997473787516355514526367188e-05);
                    break;
                }
                else
                {
                    if (uShapeData[49] == 3.0)
                    {
                        highp vec2 _23997 = _1228 - _23939;
                        highp vec2 _24000 = _23944 * vec2(0.5);
                        highp float _24459 = min(_24000.x, _24000.y);
                        highp float _24462 = min(uShapeData[54], _24459);
                        highp vec2 _24466 = abs(_23997) - _24000;
                        highp vec2 _24469 = _24466 + vec2(_24462);
                        highp float _24494 = min(uShapeData[55], _24459);
                        highp vec2 _24501 = _24466 + vec2(_24494);
                        _32204 = mix((min(max(_24469.x, _24469.y), 0.0) + length(max(_24469, vec2(0.0)))) - _24462, (min(max(_24501.x, _24501.y), 0.0) + length(max(_24501, vec2(0.0)))) - _24494, smoothstep(-2.0, 2.0, _23997.y));
                        break;
                    }
                }
            }
            _32204 = 0.0;
            break;
        } while(false);
        highp float _24524 = max(uOpticalProps.w - abs(_23800 - _32204), 0.0);
        highp float _24535 = min(_23800, _32204) - (((_24524 * _24524) * 0.25) / _20438);
        highp float _24545 = max(uOpticalProps.w - abs(_32204 - _32193), 0.0);
        highp float _24556 = min(_32204, _32193) - (((_24545 * _24545) * 0.25) / _20438);
        highp float _24566 = max(uOpticalProps.w - abs(_24556 - _32182), 0.0);
        highp float _24577 = min(_24556, _32182) - (((_24566 * _24566) * 0.25) / _20438);
        highp float _24587 = max(uOpticalProps.w - abs(_24577 - _32171), 0.0);
        highp float _24598 = min(_24577, _32171) - (((_24587 * _24587) * 0.25) / _20438);
        highp float _24608 = max(uOpticalProps.w - abs(_24598 - _32160), 0.0);
        highp float _24619 = min(_24598, _32160) - (((_24608 * _24608) * 0.25) / _20438);
        highp float _24629 = max(uOpticalProps.w - abs(_24619 - _32149), 0.0);
        highp float _24640 = min(_24619, _32149) - (((_24629 * _24629) * 0.25) / _20438);
        highp float _24650 = max(uOpticalProps.w - abs(_24640 - _32143), 0.0);
        highp float _24661 = min(_24640, _32143) - (((_24650 * _24650) * 0.25) / _20438);
        highp float _24671 = max(uOpticalProps.w - abs(_24661 - _32137), 0.0);
        highp float _24682 = min(_24661, _32137) - (((_24671 * _24671) * 0.25) / _20438);
        if (_1190 == 8)
        {
            _32210 = mix(_24535, _24682, 0.5);
            break;
        }
        _32210 = mix(_24535, _24682, 0.5);
        break;
    } while(false);
    highp vec2 _1240 = _fragCoord - _1227;
    highp float _32289 = 0.0;
    do
    {
        if (_1605)
        {
            _32289 = 1000000000.0;
            break;
        }
        highp vec2 _25063 = vec2(uShapeData[1], uShapeData[2]);
        highp vec2 _25068 = vec2(uShapeData[3], uShapeData[4]);
        highp float _32216 = 0.0;
        do
        {
            if (uShapeData[0] == 1.0)
            {
                highp vec2 _25097 = _1240 - _25063;
                highp vec2 _25100 = _25068 * vec2(0.5);
                highp float _32215 = 0.0;
                do
                {
                    if (uShapeData[5] == uShapeData[6])
                    {
                        highp float _25240 = min(_25100.x, _25100.y);
                        highp float _25243 = min(uShapeData[5], _25240);
                        highp float _25247 = min(_25243 * 1.52799999713897705078125, _25240);
                        highp float _25256 = log2(clamp(1.0 - (0.292893230915069580078125 * (_25243 / max(_25247, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                        highp float _25257 = (-1.0) / _25256;
                        highp vec2 _25282 = (abs(_25097) - _25100) + vec2(_25247);
                        highp vec2 _25285 = max(_25282, vec2(0.0));
                        highp float _25290 = max(_25285.x, _25285.y);
                        highp float _32214 = 0.0;
                        if (_25290 > 9.9999997473787516355514526367188e-05)
                        {
                            highp vec2 _25297 = _25285 / vec2(_25290);
                            _32214 = _25290 * exp2(((-1.0) * _25256) * log2(max(exp2(_25257 * log2(max(_25297.x, 9.9999997473787516355514526367188e-05))) + exp2(_25257 * log2(max(_25297.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                        }
                        else
                        {
                            _32214 = 0.0;
                        }
                        _32215 = (min(max(_25282.x, _25282.y), 0.0) + _32214) - _25247;
                        break;
                    }
                    highp float _25172 = min(_25100.x, _25100.y);
                    highp float _25175 = min(uShapeData[5], _25172);
                    highp float _25178 = min(uShapeData[6], _25172);
                    highp float _25182 = min(_25175 * 1.52799999713897705078125, _25172);
                    highp float _25191 = log2(clamp(1.0 - (0.292893230915069580078125 * (_25175 / max(_25182, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                    highp float _25192 = (-1.0) / _25191;
                    highp vec2 _25363 = abs(_25097) - _25100;
                    highp vec2 _25366 = _25363 + vec2(_25182);
                    highp vec2 _25369 = max(_25366, vec2(0.0));
                    highp float _25374 = max(_25369.x, _25369.y);
                    highp float _32211 = 0.0;
                    if (_25374 > 9.9999997473787516355514526367188e-05)
                    {
                        highp vec2 _25381 = _25369 / vec2(_25374);
                        _32211 = _25374 * exp2(((-1.0) * _25191) * log2(max(exp2(_25192 * log2(max(_25381.x, 9.9999997473787516355514526367188e-05))) + exp2(_25192 * log2(max(_25381.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                    }
                    else
                    {
                        _32211 = 0.0;
                    }
                    highp float _25201 = min(_25178 * 1.52799999713897705078125, _25172);
                    highp float _25210 = log2(clamp(1.0 - (0.292893230915069580078125 * (_25178 / max(_25201, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                    highp float _25211 = (-1.0) / _25210;
                    highp vec2 _25450 = _25363 + vec2(_25201);
                    highp vec2 _25453 = max(_25450, vec2(0.0));
                    highp float _25458 = max(_25453.x, _25453.y);
                    highp float _32213 = 0.0;
                    if (_25458 > 9.9999997473787516355514526367188e-05)
                    {
                        highp vec2 _25465 = _25453 / vec2(_25458);
                        _32213 = _25458 * exp2(((-1.0) * _25210) * log2(max(exp2(_25211 * log2(max(_25465.x, 9.9999997473787516355514526367188e-05))) + exp2(_25211 * log2(max(_25465.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                    }
                    else
                    {
                        _32213 = 0.0;
                    }
                    _32215 = mix((min(max(_25366.x, _25366.y), 0.0) + _32211) - _25182, (min(max(_25450.x, _25450.y), 0.0) + _32213) - _25201, smoothstep(-2.0, 2.0, _25097.y));
                    break;
                } while(false);
                _32216 = _32215;
                break;
            }
            else
            {
                if (uShapeData[0] == 2.0)
                {
                    highp vec2 _25110 = _1240 - _25063;
                    highp vec2 _25525 = max(_25068 * vec2(0.5), vec2(9.9999997473787516355514526367188e-05));
                    highp float _25536 = length(_25110 * (vec2(1.0) / _25525));
                    _32216 = (_25536 * (_25536 - 1.0)) / max(length(_25110 * (vec2(1.0) / (_25525 * _25525))), 9.9999997473787516355514526367188e-05);
                    break;
                }
                else
                {
                    if (uShapeData[0] == 3.0)
                    {
                        highp vec2 _25121 = _1240 - _25063;
                        highp vec2 _25124 = _25068 * vec2(0.5);
                        highp float _25583 = min(_25124.x, _25124.y);
                        highp float _25586 = min(uShapeData[5], _25583);
                        highp vec2 _25590 = abs(_25121) - _25124;
                        highp vec2 _25593 = _25590 + vec2(_25586);
                        highp float _25618 = min(uShapeData[6], _25583);
                        highp vec2 _25625 = _25590 + vec2(_25618);
                        _32216 = mix((min(max(_25593.x, _25593.y), 0.0) + length(max(_25593, vec2(0.0)))) - _25586, (min(max(_25625.x, _25625.y), 0.0) + length(max(_25625, vec2(0.0)))) - _25618, smoothstep(-2.0, 2.0, _25121.y));
                        break;
                    }
                }
            }
            _32216 = 0.0;
            break;
        } while(false);
        if (_1190 == 1)
        {
            _32289 = _32216;
            break;
        }
        highp vec2 _25651 = vec2(uShapeData[8], uShapeData[9]);
        highp vec2 _25656 = vec2(uShapeData[10], uShapeData[11]);
        highp float _32222 = 0.0;
        do
        {
            if (uShapeData[7] == 1.0)
            {
                highp vec2 _25685 = _1240 - _25651;
                highp vec2 _25688 = _25656 * vec2(0.5);
                highp float _32221 = 0.0;
                do
                {
                    if (uShapeData[12] == uShapeData[13])
                    {
                        highp float _25828 = min(_25688.x, _25688.y);
                        highp float _25831 = min(uShapeData[12], _25828);
                        highp float _25835 = min(_25831 * 1.52799999713897705078125, _25828);
                        highp float _25844 = log2(clamp(1.0 - (0.292893230915069580078125 * (_25831 / max(_25835, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                        highp float _25845 = (-1.0) / _25844;
                        highp vec2 _25870 = (abs(_25685) - _25688) + vec2(_25835);
                        highp vec2 _25873 = max(_25870, vec2(0.0));
                        highp float _25878 = max(_25873.x, _25873.y);
                        highp float _32220 = 0.0;
                        if (_25878 > 9.9999997473787516355514526367188e-05)
                        {
                            highp vec2 _25885 = _25873 / vec2(_25878);
                            _32220 = _25878 * exp2(((-1.0) * _25844) * log2(max(exp2(_25845 * log2(max(_25885.x, 9.9999997473787516355514526367188e-05))) + exp2(_25845 * log2(max(_25885.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                        }
                        else
                        {
                            _32220 = 0.0;
                        }
                        _32221 = (min(max(_25870.x, _25870.y), 0.0) + _32220) - _25835;
                        break;
                    }
                    highp float _25760 = min(_25688.x, _25688.y);
                    highp float _25763 = min(uShapeData[12], _25760);
                    highp float _25766 = min(uShapeData[13], _25760);
                    highp float _25770 = min(_25763 * 1.52799999713897705078125, _25760);
                    highp float _25779 = log2(clamp(1.0 - (0.292893230915069580078125 * (_25763 / max(_25770, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                    highp float _25780 = (-1.0) / _25779;
                    highp vec2 _25951 = abs(_25685) - _25688;
                    highp vec2 _25954 = _25951 + vec2(_25770);
                    highp vec2 _25957 = max(_25954, vec2(0.0));
                    highp float _25962 = max(_25957.x, _25957.y);
                    highp float _32217 = 0.0;
                    if (_25962 > 9.9999997473787516355514526367188e-05)
                    {
                        highp vec2 _25969 = _25957 / vec2(_25962);
                        _32217 = _25962 * exp2(((-1.0) * _25779) * log2(max(exp2(_25780 * log2(max(_25969.x, 9.9999997473787516355514526367188e-05))) + exp2(_25780 * log2(max(_25969.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                    }
                    else
                    {
                        _32217 = 0.0;
                    }
                    highp float _25789 = min(_25766 * 1.52799999713897705078125, _25760);
                    highp float _25798 = log2(clamp(1.0 - (0.292893230915069580078125 * (_25766 / max(_25789, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                    highp float _25799 = (-1.0) / _25798;
                    highp vec2 _26038 = _25951 + vec2(_25789);
                    highp vec2 _26041 = max(_26038, vec2(0.0));
                    highp float _26046 = max(_26041.x, _26041.y);
                    highp float _32219 = 0.0;
                    if (_26046 > 9.9999997473787516355514526367188e-05)
                    {
                        highp vec2 _26053 = _26041 / vec2(_26046);
                        _32219 = _26046 * exp2(((-1.0) * _25798) * log2(max(exp2(_25799 * log2(max(_26053.x, 9.9999997473787516355514526367188e-05))) + exp2(_25799 * log2(max(_26053.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                    }
                    else
                    {
                        _32219 = 0.0;
                    }
                    _32221 = mix((min(max(_25954.x, _25954.y), 0.0) + _32217) - _25770, (min(max(_26038.x, _26038.y), 0.0) + _32219) - _25789, smoothstep(-2.0, 2.0, _25685.y));
                    break;
                } while(false);
                _32222 = _32221;
                break;
            }
            else
            {
                if (uShapeData[7] == 2.0)
                {
                    highp vec2 _25698 = _1240 - _25651;
                    highp vec2 _26113 = max(_25656 * vec2(0.5), vec2(9.9999997473787516355514526367188e-05));
                    highp float _26124 = length(_25698 * (vec2(1.0) / _26113));
                    _32222 = (_26124 * (_26124 - 1.0)) / max(length(_25698 * (vec2(1.0) / (_26113 * _26113))), 9.9999997473787516355514526367188e-05);
                    break;
                }
                else
                {
                    if (uShapeData[7] == 3.0)
                    {
                        highp vec2 _25709 = _1240 - _25651;
                        highp vec2 _25712 = _25656 * vec2(0.5);
                        highp float _26171 = min(_25712.x, _25712.y);
                        highp float _26174 = min(uShapeData[12], _26171);
                        highp vec2 _26178 = abs(_25709) - _25712;
                        highp vec2 _26181 = _26178 + vec2(_26174);
                        highp float _26206 = min(uShapeData[13], _26171);
                        highp vec2 _26213 = _26178 + vec2(_26206);
                        _32222 = mix((min(max(_26181.x, _26181.y), 0.0) + length(max(_26181, vec2(0.0)))) - _26174, (min(max(_26213.x, _26213.y), 0.0) + length(max(_26213, vec2(0.0)))) - _26206, smoothstep(-2.0, 2.0, _25709.y));
                        break;
                    }
                }
            }
            _32222 = 0.0;
            break;
        } while(false);
        highp float _26236 = max(uOpticalProps.w - abs(_32216 - _32222), 0.0);
        highp float _26245 = max(uOpticalProps.w, 9.9999997473787516355514526367188e-06);
        highp float _26247 = min(_32216, _32222) - (((_26236 * _26236) * 0.25) / _26245);
        highp float _26257 = max(uOpticalProps.w - abs(_32222 - _32216), 0.0);
        if (_1190 == 2)
        {
            _32289 = mix(_26247, min(_32222, _32216) - (((_26257 * _26257) * 0.25) / _26245), 0.5);
            break;
        }
        highp vec2 _26281 = vec2(uShapeData[15], uShapeData[16]);
        highp vec2 _26286 = vec2(uShapeData[17], uShapeData[18]);
        highp float _32228 = 0.0;
        do
        {
            if (uShapeData[14] == 1.0)
            {
                highp vec2 _26315 = _1240 - _26281;
                highp vec2 _26318 = _26286 * vec2(0.5);
                highp float _32227 = 0.0;
                do
                {
                    if (uShapeData[19] == uShapeData[20])
                    {
                        highp float _26458 = min(_26318.x, _26318.y);
                        highp float _26461 = min(uShapeData[19], _26458);
                        highp float _26465 = min(_26461 * 1.52799999713897705078125, _26458);
                        highp float _26474 = log2(clamp(1.0 - (0.292893230915069580078125 * (_26461 / max(_26465, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                        highp float _26475 = (-1.0) / _26474;
                        highp vec2 _26500 = (abs(_26315) - _26318) + vec2(_26465);
                        highp vec2 _26503 = max(_26500, vec2(0.0));
                        highp float _26508 = max(_26503.x, _26503.y);
                        highp float _32226 = 0.0;
                        if (_26508 > 9.9999997473787516355514526367188e-05)
                        {
                            highp vec2 _26515 = _26503 / vec2(_26508);
                            _32226 = _26508 * exp2(((-1.0) * _26474) * log2(max(exp2(_26475 * log2(max(_26515.x, 9.9999997473787516355514526367188e-05))) + exp2(_26475 * log2(max(_26515.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                        }
                        else
                        {
                            _32226 = 0.0;
                        }
                        _32227 = (min(max(_26500.x, _26500.y), 0.0) + _32226) - _26465;
                        break;
                    }
                    highp float _26390 = min(_26318.x, _26318.y);
                    highp float _26393 = min(uShapeData[19], _26390);
                    highp float _26396 = min(uShapeData[20], _26390);
                    highp float _26400 = min(_26393 * 1.52799999713897705078125, _26390);
                    highp float _26409 = log2(clamp(1.0 - (0.292893230915069580078125 * (_26393 / max(_26400, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                    highp float _26410 = (-1.0) / _26409;
                    highp vec2 _26581 = abs(_26315) - _26318;
                    highp vec2 _26584 = _26581 + vec2(_26400);
                    highp vec2 _26587 = max(_26584, vec2(0.0));
                    highp float _26592 = max(_26587.x, _26587.y);
                    highp float _32223 = 0.0;
                    if (_26592 > 9.9999997473787516355514526367188e-05)
                    {
                        highp vec2 _26599 = _26587 / vec2(_26592);
                        _32223 = _26592 * exp2(((-1.0) * _26409) * log2(max(exp2(_26410 * log2(max(_26599.x, 9.9999997473787516355514526367188e-05))) + exp2(_26410 * log2(max(_26599.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                    }
                    else
                    {
                        _32223 = 0.0;
                    }
                    highp float _26419 = min(_26396 * 1.52799999713897705078125, _26390);
                    highp float _26428 = log2(clamp(1.0 - (0.292893230915069580078125 * (_26396 / max(_26419, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                    highp float _26429 = (-1.0) / _26428;
                    highp vec2 _26668 = _26581 + vec2(_26419);
                    highp vec2 _26671 = max(_26668, vec2(0.0));
                    highp float _26676 = max(_26671.x, _26671.y);
                    highp float _32225 = 0.0;
                    if (_26676 > 9.9999997473787516355514526367188e-05)
                    {
                        highp vec2 _26683 = _26671 / vec2(_26676);
                        _32225 = _26676 * exp2(((-1.0) * _26428) * log2(max(exp2(_26429 * log2(max(_26683.x, 9.9999997473787516355514526367188e-05))) + exp2(_26429 * log2(max(_26683.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                    }
                    else
                    {
                        _32225 = 0.0;
                    }
                    _32227 = mix((min(max(_26584.x, _26584.y), 0.0) + _32223) - _26400, (min(max(_26668.x, _26668.y), 0.0) + _32225) - _26419, smoothstep(-2.0, 2.0, _26315.y));
                    break;
                } while(false);
                _32228 = _32227;
                break;
            }
            else
            {
                if (uShapeData[14] == 2.0)
                {
                    highp vec2 _26328 = _1240 - _26281;
                    highp vec2 _26743 = max(_26286 * vec2(0.5), vec2(9.9999997473787516355514526367188e-05));
                    highp float _26754 = length(_26328 * (vec2(1.0) / _26743));
                    _32228 = (_26754 * (_26754 - 1.0)) / max(length(_26328 * (vec2(1.0) / (_26743 * _26743))), 9.9999997473787516355514526367188e-05);
                    break;
                }
                else
                {
                    if (uShapeData[14] == 3.0)
                    {
                        highp vec2 _26339 = _1240 - _26281;
                        highp vec2 _26342 = _26286 * vec2(0.5);
                        highp float _26801 = min(_26342.x, _26342.y);
                        highp float _26804 = min(uShapeData[19], _26801);
                        highp vec2 _26808 = abs(_26339) - _26342;
                        highp vec2 _26811 = _26808 + vec2(_26804);
                        highp float _26836 = min(uShapeData[20], _26801);
                        highp vec2 _26843 = _26808 + vec2(_26836);
                        _32228 = mix((min(max(_26811.x, _26811.y), 0.0) + length(max(_26811, vec2(0.0)))) - _26804, (min(max(_26843.x, _26843.y), 0.0) + length(max(_26843, vec2(0.0)))) - _26836, smoothstep(-2.0, 2.0, _26339.y));
                        break;
                    }
                }
            }
            _32228 = 0.0;
            break;
        } while(false);
        highp float _26866 = max(uOpticalProps.w - abs(_26247 - _32228), 0.0);
        highp float _26877 = min(_26247, _32228) - (((_26866 * _26866) * 0.25) / _26245);
        highp float _26887 = max(uOpticalProps.w - abs(_32228 - _32222), 0.0);
        highp float _26898 = min(_32228, _32222) - (((_26887 * _26887) * 0.25) / _26245);
        highp float _26908 = max(uOpticalProps.w - abs(_26898 - _32216), 0.0);
        if (_1190 == 3)
        {
            _32289 = mix(_26877, min(_26898, _32216) - (((_26908 * _26908) * 0.25) / _26245), 0.5);
            break;
        }
        highp vec2 _26932 = vec2(uShapeData[22], uShapeData[23]);
        highp vec2 _26937 = vec2(uShapeData[24], uShapeData[25]);
        highp float _32239 = 0.0;
        do
        {
            if (uShapeData[21] == 1.0)
            {
                highp vec2 _26966 = _1240 - _26932;
                highp vec2 _26969 = _26937 * vec2(0.5);
                highp float _32238 = 0.0;
                do
                {
                    if (uShapeData[26] == uShapeData[27])
                    {
                        highp float _27109 = min(_26969.x, _26969.y);
                        highp float _27112 = min(uShapeData[26], _27109);
                        highp float _27116 = min(_27112 * 1.52799999713897705078125, _27109);
                        highp float _27125 = log2(clamp(1.0 - (0.292893230915069580078125 * (_27112 / max(_27116, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                        highp float _27126 = (-1.0) / _27125;
                        highp vec2 _27151 = (abs(_26966) - _26969) + vec2(_27116);
                        highp vec2 _27154 = max(_27151, vec2(0.0));
                        highp float _27159 = max(_27154.x, _27154.y);
                        highp float _32237 = 0.0;
                        if (_27159 > 9.9999997473787516355514526367188e-05)
                        {
                            highp vec2 _27166 = _27154 / vec2(_27159);
                            _32237 = _27159 * exp2(((-1.0) * _27125) * log2(max(exp2(_27126 * log2(max(_27166.x, 9.9999997473787516355514526367188e-05))) + exp2(_27126 * log2(max(_27166.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                        }
                        else
                        {
                            _32237 = 0.0;
                        }
                        _32238 = (min(max(_27151.x, _27151.y), 0.0) + _32237) - _27116;
                        break;
                    }
                    highp float _27041 = min(_26969.x, _26969.y);
                    highp float _27044 = min(uShapeData[26], _27041);
                    highp float _27047 = min(uShapeData[27], _27041);
                    highp float _27051 = min(_27044 * 1.52799999713897705078125, _27041);
                    highp float _27060 = log2(clamp(1.0 - (0.292893230915069580078125 * (_27044 / max(_27051, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                    highp float _27061 = (-1.0) / _27060;
                    highp vec2 _27232 = abs(_26966) - _26969;
                    highp vec2 _27235 = _27232 + vec2(_27051);
                    highp vec2 _27238 = max(_27235, vec2(0.0));
                    highp float _27243 = max(_27238.x, _27238.y);
                    highp float _32234 = 0.0;
                    if (_27243 > 9.9999997473787516355514526367188e-05)
                    {
                        highp vec2 _27250 = _27238 / vec2(_27243);
                        _32234 = _27243 * exp2(((-1.0) * _27060) * log2(max(exp2(_27061 * log2(max(_27250.x, 9.9999997473787516355514526367188e-05))) + exp2(_27061 * log2(max(_27250.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                    }
                    else
                    {
                        _32234 = 0.0;
                    }
                    highp float _27070 = min(_27047 * 1.52799999713897705078125, _27041);
                    highp float _27079 = log2(clamp(1.0 - (0.292893230915069580078125 * (_27047 / max(_27070, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                    highp float _27080 = (-1.0) / _27079;
                    highp vec2 _27319 = _27232 + vec2(_27070);
                    highp vec2 _27322 = max(_27319, vec2(0.0));
                    highp float _27327 = max(_27322.x, _27322.y);
                    highp float _32236 = 0.0;
                    if (_27327 > 9.9999997473787516355514526367188e-05)
                    {
                        highp vec2 _27334 = _27322 / vec2(_27327);
                        _32236 = _27327 * exp2(((-1.0) * _27079) * log2(max(exp2(_27080 * log2(max(_27334.x, 9.9999997473787516355514526367188e-05))) + exp2(_27080 * log2(max(_27334.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                    }
                    else
                    {
                        _32236 = 0.0;
                    }
                    _32238 = mix((min(max(_27235.x, _27235.y), 0.0) + _32234) - _27051, (min(max(_27319.x, _27319.y), 0.0) + _32236) - _27070, smoothstep(-2.0, 2.0, _26966.y));
                    break;
                } while(false);
                _32239 = _32238;
                break;
            }
            else
            {
                if (uShapeData[21] == 2.0)
                {
                    highp vec2 _26979 = _1240 - _26932;
                    highp vec2 _27394 = max(_26937 * vec2(0.5), vec2(9.9999997473787516355514526367188e-05));
                    highp float _27405 = length(_26979 * (vec2(1.0) / _27394));
                    _32239 = (_27405 * (_27405 - 1.0)) / max(length(_26979 * (vec2(1.0) / (_27394 * _27394))), 9.9999997473787516355514526367188e-05);
                    break;
                }
                else
                {
                    if (uShapeData[21] == 3.0)
                    {
                        highp vec2 _26990 = _1240 - _26932;
                        highp vec2 _26993 = _26937 * vec2(0.5);
                        highp float _27452 = min(_26993.x, _26993.y);
                        highp float _27455 = min(uShapeData[26], _27452);
                        highp vec2 _27459 = abs(_26990) - _26993;
                        highp vec2 _27462 = _27459 + vec2(_27455);
                        highp float _27487 = min(uShapeData[27], _27452);
                        highp vec2 _27494 = _27459 + vec2(_27487);
                        _32239 = mix((min(max(_27462.x, _27462.y), 0.0) + length(max(_27462, vec2(0.0)))) - _27455, (min(max(_27494.x, _27494.y), 0.0) + length(max(_27494, vec2(0.0)))) - _27487, smoothstep(-2.0, 2.0, _26990.y));
                        break;
                    }
                }
            }
            _32239 = 0.0;
            break;
        } while(false);
        highp float _27517 = max(uOpticalProps.w - abs(_26877 - _32239), 0.0);
        highp float _27528 = min(_26877, _32239) - (((_27517 * _27517) * 0.25) / _26245);
        highp float _27538 = max(uOpticalProps.w - abs(_32239 - _32228), 0.0);
        highp float _27549 = min(_32239, _32228) - (((_27538 * _27538) * 0.25) / _26245);
        highp float _27559 = max(uOpticalProps.w - abs(_27549 - _32222), 0.0);
        highp float _27570 = min(_27549, _32222) - (((_27559 * _27559) * 0.25) / _26245);
        highp float _27580 = max(uOpticalProps.w - abs(_27570 - _32216), 0.0);
        if (_1190 == 4)
        {
            _32289 = mix(_27528, min(_27570, _32216) - (((_27580 * _27580) * 0.25) / _26245), 0.5);
            break;
        }
        highp vec2 _27604 = vec2(uShapeData[29], uShapeData[30]);
        highp vec2 _27609 = vec2(uShapeData[31], uShapeData[32]);
        highp float _32250 = 0.0;
        do
        {
            if (uShapeData[28] == 1.0)
            {
                highp vec2 _27638 = _1240 - _27604;
                highp vec2 _27641 = _27609 * vec2(0.5);
                highp float _32249 = 0.0;
                do
                {
                    if (uShapeData[33] == uShapeData[34])
                    {
                        highp float _27781 = min(_27641.x, _27641.y);
                        highp float _27784 = min(uShapeData[33], _27781);
                        highp float _27788 = min(_27784 * 1.52799999713897705078125, _27781);
                        highp float _27797 = log2(clamp(1.0 - (0.292893230915069580078125 * (_27784 / max(_27788, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                        highp float _27798 = (-1.0) / _27797;
                        highp vec2 _27823 = (abs(_27638) - _27641) + vec2(_27788);
                        highp vec2 _27826 = max(_27823, vec2(0.0));
                        highp float _27831 = max(_27826.x, _27826.y);
                        highp float _32248 = 0.0;
                        if (_27831 > 9.9999997473787516355514526367188e-05)
                        {
                            highp vec2 _27838 = _27826 / vec2(_27831);
                            _32248 = _27831 * exp2(((-1.0) * _27797) * log2(max(exp2(_27798 * log2(max(_27838.x, 9.9999997473787516355514526367188e-05))) + exp2(_27798 * log2(max(_27838.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                        }
                        else
                        {
                            _32248 = 0.0;
                        }
                        _32249 = (min(max(_27823.x, _27823.y), 0.0) + _32248) - _27788;
                        break;
                    }
                    highp float _27713 = min(_27641.x, _27641.y);
                    highp float _27716 = min(uShapeData[33], _27713);
                    highp float _27719 = min(uShapeData[34], _27713);
                    highp float _27723 = min(_27716 * 1.52799999713897705078125, _27713);
                    highp float _27732 = log2(clamp(1.0 - (0.292893230915069580078125 * (_27716 / max(_27723, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                    highp float _27733 = (-1.0) / _27732;
                    highp vec2 _27904 = abs(_27638) - _27641;
                    highp vec2 _27907 = _27904 + vec2(_27723);
                    highp vec2 _27910 = max(_27907, vec2(0.0));
                    highp float _27915 = max(_27910.x, _27910.y);
                    highp float _32245 = 0.0;
                    if (_27915 > 9.9999997473787516355514526367188e-05)
                    {
                        highp vec2 _27922 = _27910 / vec2(_27915);
                        _32245 = _27915 * exp2(((-1.0) * _27732) * log2(max(exp2(_27733 * log2(max(_27922.x, 9.9999997473787516355514526367188e-05))) + exp2(_27733 * log2(max(_27922.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                    }
                    else
                    {
                        _32245 = 0.0;
                    }
                    highp float _27742 = min(_27719 * 1.52799999713897705078125, _27713);
                    highp float _27751 = log2(clamp(1.0 - (0.292893230915069580078125 * (_27719 / max(_27742, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                    highp float _27752 = (-1.0) / _27751;
                    highp vec2 _27991 = _27904 + vec2(_27742);
                    highp vec2 _27994 = max(_27991, vec2(0.0));
                    highp float _27999 = max(_27994.x, _27994.y);
                    highp float _32247 = 0.0;
                    if (_27999 > 9.9999997473787516355514526367188e-05)
                    {
                        highp vec2 _28006 = _27994 / vec2(_27999);
                        _32247 = _27999 * exp2(((-1.0) * _27751) * log2(max(exp2(_27752 * log2(max(_28006.x, 9.9999997473787516355514526367188e-05))) + exp2(_27752 * log2(max(_28006.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                    }
                    else
                    {
                        _32247 = 0.0;
                    }
                    _32249 = mix((min(max(_27907.x, _27907.y), 0.0) + _32245) - _27723, (min(max(_27991.x, _27991.y), 0.0) + _32247) - _27742, smoothstep(-2.0, 2.0, _27638.y));
                    break;
                } while(false);
                _32250 = _32249;
                break;
            }
            else
            {
                if (uShapeData[28] == 2.0)
                {
                    highp vec2 _27651 = _1240 - _27604;
                    highp vec2 _28066 = max(_27609 * vec2(0.5), vec2(9.9999997473787516355514526367188e-05));
                    highp float _28077 = length(_27651 * (vec2(1.0) / _28066));
                    _32250 = (_28077 * (_28077 - 1.0)) / max(length(_27651 * (vec2(1.0) / (_28066 * _28066))), 9.9999997473787516355514526367188e-05);
                    break;
                }
                else
                {
                    if (uShapeData[28] == 3.0)
                    {
                        highp vec2 _27662 = _1240 - _27604;
                        highp vec2 _27665 = _27609 * vec2(0.5);
                        highp float _28124 = min(_27665.x, _27665.y);
                        highp float _28127 = min(uShapeData[33], _28124);
                        highp vec2 _28131 = abs(_27662) - _27665;
                        highp vec2 _28134 = _28131 + vec2(_28127);
                        highp float _28159 = min(uShapeData[34], _28124);
                        highp vec2 _28166 = _28131 + vec2(_28159);
                        _32250 = mix((min(max(_28134.x, _28134.y), 0.0) + length(max(_28134, vec2(0.0)))) - _28127, (min(max(_28166.x, _28166.y), 0.0) + length(max(_28166, vec2(0.0)))) - _28159, smoothstep(-2.0, 2.0, _27662.y));
                        break;
                    }
                }
            }
            _32250 = 0.0;
            break;
        } while(false);
        highp float _28189 = max(uOpticalProps.w - abs(_27528 - _32250), 0.0);
        highp float _28200 = min(_27528, _32250) - (((_28189 * _28189) * 0.25) / _26245);
        highp float _28210 = max(uOpticalProps.w - abs(_32250 - _32239), 0.0);
        highp float _28221 = min(_32250, _32239) - (((_28210 * _28210) * 0.25) / _26245);
        highp float _28231 = max(uOpticalProps.w - abs(_28221 - _32228), 0.0);
        highp float _28242 = min(_28221, _32228) - (((_28231 * _28231) * 0.25) / _26245);
        highp float _28252 = max(uOpticalProps.w - abs(_28242 - _32222), 0.0);
        highp float _28263 = min(_28242, _32222) - (((_28252 * _28252) * 0.25) / _26245);
        highp float _28273 = max(uOpticalProps.w - abs(_28263 - _32216), 0.0);
        if (_1190 == 5)
        {
            _32289 = mix(_28200, min(_28263, _32216) - (((_28273 * _28273) * 0.25) / _26245), 0.5);
            break;
        }
        highp vec2 _28297 = vec2(uShapeData[36], uShapeData[37]);
        highp vec2 _28302 = vec2(uShapeData[38], uShapeData[39]);
        highp float _32261 = 0.0;
        do
        {
            if (uShapeData[35] == 1.0)
            {
                highp vec2 _28331 = _1240 - _28297;
                highp vec2 _28334 = _28302 * vec2(0.5);
                highp float _32260 = 0.0;
                do
                {
                    if (uShapeData[40] == uShapeData[41])
                    {
                        highp float _28474 = min(_28334.x, _28334.y);
                        highp float _28477 = min(uShapeData[40], _28474);
                        highp float _28481 = min(_28477 * 1.52799999713897705078125, _28474);
                        highp float _28490 = log2(clamp(1.0 - (0.292893230915069580078125 * (_28477 / max(_28481, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                        highp float _28491 = (-1.0) / _28490;
                        highp vec2 _28516 = (abs(_28331) - _28334) + vec2(_28481);
                        highp vec2 _28519 = max(_28516, vec2(0.0));
                        highp float _28524 = max(_28519.x, _28519.y);
                        highp float _32259 = 0.0;
                        if (_28524 > 9.9999997473787516355514526367188e-05)
                        {
                            highp vec2 _28531 = _28519 / vec2(_28524);
                            _32259 = _28524 * exp2(((-1.0) * _28490) * log2(max(exp2(_28491 * log2(max(_28531.x, 9.9999997473787516355514526367188e-05))) + exp2(_28491 * log2(max(_28531.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                        }
                        else
                        {
                            _32259 = 0.0;
                        }
                        _32260 = (min(max(_28516.x, _28516.y), 0.0) + _32259) - _28481;
                        break;
                    }
                    highp float _28406 = min(_28334.x, _28334.y);
                    highp float _28409 = min(uShapeData[40], _28406);
                    highp float _28412 = min(uShapeData[41], _28406);
                    highp float _28416 = min(_28409 * 1.52799999713897705078125, _28406);
                    highp float _28425 = log2(clamp(1.0 - (0.292893230915069580078125 * (_28409 / max(_28416, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                    highp float _28426 = (-1.0) / _28425;
                    highp vec2 _28597 = abs(_28331) - _28334;
                    highp vec2 _28600 = _28597 + vec2(_28416);
                    highp vec2 _28603 = max(_28600, vec2(0.0));
                    highp float _28608 = max(_28603.x, _28603.y);
                    highp float _32256 = 0.0;
                    if (_28608 > 9.9999997473787516355514526367188e-05)
                    {
                        highp vec2 _28615 = _28603 / vec2(_28608);
                        _32256 = _28608 * exp2(((-1.0) * _28425) * log2(max(exp2(_28426 * log2(max(_28615.x, 9.9999997473787516355514526367188e-05))) + exp2(_28426 * log2(max(_28615.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                    }
                    else
                    {
                        _32256 = 0.0;
                    }
                    highp float _28435 = min(_28412 * 1.52799999713897705078125, _28406);
                    highp float _28444 = log2(clamp(1.0 - (0.292893230915069580078125 * (_28412 / max(_28435, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                    highp float _28445 = (-1.0) / _28444;
                    highp vec2 _28684 = _28597 + vec2(_28435);
                    highp vec2 _28687 = max(_28684, vec2(0.0));
                    highp float _28692 = max(_28687.x, _28687.y);
                    highp float _32258 = 0.0;
                    if (_28692 > 9.9999997473787516355514526367188e-05)
                    {
                        highp vec2 _28699 = _28687 / vec2(_28692);
                        _32258 = _28692 * exp2(((-1.0) * _28444) * log2(max(exp2(_28445 * log2(max(_28699.x, 9.9999997473787516355514526367188e-05))) + exp2(_28445 * log2(max(_28699.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                    }
                    else
                    {
                        _32258 = 0.0;
                    }
                    _32260 = mix((min(max(_28600.x, _28600.y), 0.0) + _32256) - _28416, (min(max(_28684.x, _28684.y), 0.0) + _32258) - _28435, smoothstep(-2.0, 2.0, _28331.y));
                    break;
                } while(false);
                _32261 = _32260;
                break;
            }
            else
            {
                if (uShapeData[35] == 2.0)
                {
                    highp vec2 _28344 = _1240 - _28297;
                    highp vec2 _28759 = max(_28302 * vec2(0.5), vec2(9.9999997473787516355514526367188e-05));
                    highp float _28770 = length(_28344 * (vec2(1.0) / _28759));
                    _32261 = (_28770 * (_28770 - 1.0)) / max(length(_28344 * (vec2(1.0) / (_28759 * _28759))), 9.9999997473787516355514526367188e-05);
                    break;
                }
                else
                {
                    if (uShapeData[35] == 3.0)
                    {
                        highp vec2 _28355 = _1240 - _28297;
                        highp vec2 _28358 = _28302 * vec2(0.5);
                        highp float _28817 = min(_28358.x, _28358.y);
                        highp float _28820 = min(uShapeData[40], _28817);
                        highp vec2 _28824 = abs(_28355) - _28358;
                        highp vec2 _28827 = _28824 + vec2(_28820);
                        highp float _28852 = min(uShapeData[41], _28817);
                        highp vec2 _28859 = _28824 + vec2(_28852);
                        _32261 = mix((min(max(_28827.x, _28827.y), 0.0) + length(max(_28827, vec2(0.0)))) - _28820, (min(max(_28859.x, _28859.y), 0.0) + length(max(_28859, vec2(0.0)))) - _28852, smoothstep(-2.0, 2.0, _28355.y));
                        break;
                    }
                }
            }
            _32261 = 0.0;
            break;
        } while(false);
        highp float _28882 = max(uOpticalProps.w - abs(_28200 - _32261), 0.0);
        highp float _28893 = min(_28200, _32261) - (((_28882 * _28882) * 0.25) / _26245);
        highp float _28903 = max(uOpticalProps.w - abs(_32261 - _32250), 0.0);
        highp float _28914 = min(_32261, _32250) - (((_28903 * _28903) * 0.25) / _26245);
        highp float _28924 = max(uOpticalProps.w - abs(_28914 - _32239), 0.0);
        highp float _28935 = min(_28914, _32239) - (((_28924 * _28924) * 0.25) / _26245);
        highp float _28945 = max(uOpticalProps.w - abs(_28935 - _32228), 0.0);
        highp float _28956 = min(_28935, _32228) - (((_28945 * _28945) * 0.25) / _26245);
        highp float _28966 = max(uOpticalProps.w - abs(_28956 - _32222), 0.0);
        highp float _28977 = min(_28956, _32222) - (((_28966 * _28966) * 0.25) / _26245);
        highp float _28987 = max(uOpticalProps.w - abs(_28977 - _32216), 0.0);
        if (_1190 == 6)
        {
            _32289 = mix(_28893, min(_28977, _32216) - (((_28987 * _28987) * 0.25) / _26245), 0.5);
            break;
        }
        highp vec2 _29011 = vec2(uShapeData[43], uShapeData[44]);
        highp vec2 _29016 = vec2(uShapeData[45], uShapeData[46]);
        highp float _32272 = 0.0;
        do
        {
            if (uShapeData[42] == 1.0)
            {
                highp vec2 _29045 = _1240 - _29011;
                highp vec2 _29048 = _29016 * vec2(0.5);
                highp float _32271 = 0.0;
                do
                {
                    if (uShapeData[47] == uShapeData[48])
                    {
                        highp float _29188 = min(_29048.x, _29048.y);
                        highp float _29191 = min(uShapeData[47], _29188);
                        highp float _29195 = min(_29191 * 1.52799999713897705078125, _29188);
                        highp float _29204 = log2(clamp(1.0 - (0.292893230915069580078125 * (_29191 / max(_29195, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                        highp float _29205 = (-1.0) / _29204;
                        highp vec2 _29230 = (abs(_29045) - _29048) + vec2(_29195);
                        highp vec2 _29233 = max(_29230, vec2(0.0));
                        highp float _29238 = max(_29233.x, _29233.y);
                        highp float _32270 = 0.0;
                        if (_29238 > 9.9999997473787516355514526367188e-05)
                        {
                            highp vec2 _29245 = _29233 / vec2(_29238);
                            _32270 = _29238 * exp2(((-1.0) * _29204) * log2(max(exp2(_29205 * log2(max(_29245.x, 9.9999997473787516355514526367188e-05))) + exp2(_29205 * log2(max(_29245.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                        }
                        else
                        {
                            _32270 = 0.0;
                        }
                        _32271 = (min(max(_29230.x, _29230.y), 0.0) + _32270) - _29195;
                        break;
                    }
                    highp float _29120 = min(_29048.x, _29048.y);
                    highp float _29123 = min(uShapeData[47], _29120);
                    highp float _29126 = min(uShapeData[48], _29120);
                    highp float _29130 = min(_29123 * 1.52799999713897705078125, _29120);
                    highp float _29139 = log2(clamp(1.0 - (0.292893230915069580078125 * (_29123 / max(_29130, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                    highp float _29140 = (-1.0) / _29139;
                    highp vec2 _29311 = abs(_29045) - _29048;
                    highp vec2 _29314 = _29311 + vec2(_29130);
                    highp vec2 _29317 = max(_29314, vec2(0.0));
                    highp float _29322 = max(_29317.x, _29317.y);
                    highp float _32267 = 0.0;
                    if (_29322 > 9.9999997473787516355514526367188e-05)
                    {
                        highp vec2 _29329 = _29317 / vec2(_29322);
                        _32267 = _29322 * exp2(((-1.0) * _29139) * log2(max(exp2(_29140 * log2(max(_29329.x, 9.9999997473787516355514526367188e-05))) + exp2(_29140 * log2(max(_29329.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                    }
                    else
                    {
                        _32267 = 0.0;
                    }
                    highp float _29149 = min(_29126 * 1.52799999713897705078125, _29120);
                    highp float _29158 = log2(clamp(1.0 - (0.292893230915069580078125 * (_29126 / max(_29149, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                    highp float _29159 = (-1.0) / _29158;
                    highp vec2 _29398 = _29311 + vec2(_29149);
                    highp vec2 _29401 = max(_29398, vec2(0.0));
                    highp float _29406 = max(_29401.x, _29401.y);
                    highp float _32269 = 0.0;
                    if (_29406 > 9.9999997473787516355514526367188e-05)
                    {
                        highp vec2 _29413 = _29401 / vec2(_29406);
                        _32269 = _29406 * exp2(((-1.0) * _29158) * log2(max(exp2(_29159 * log2(max(_29413.x, 9.9999997473787516355514526367188e-05))) + exp2(_29159 * log2(max(_29413.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                    }
                    else
                    {
                        _32269 = 0.0;
                    }
                    _32271 = mix((min(max(_29314.x, _29314.y), 0.0) + _32267) - _29130, (min(max(_29398.x, _29398.y), 0.0) + _32269) - _29149, smoothstep(-2.0, 2.0, _29045.y));
                    break;
                } while(false);
                _32272 = _32271;
                break;
            }
            else
            {
                if (uShapeData[42] == 2.0)
                {
                    highp vec2 _29058 = _1240 - _29011;
                    highp vec2 _29473 = max(_29016 * vec2(0.5), vec2(9.9999997473787516355514526367188e-05));
                    highp float _29484 = length(_29058 * (vec2(1.0) / _29473));
                    _32272 = (_29484 * (_29484 - 1.0)) / max(length(_29058 * (vec2(1.0) / (_29473 * _29473))), 9.9999997473787516355514526367188e-05);
                    break;
                }
                else
                {
                    if (uShapeData[42] == 3.0)
                    {
                        highp vec2 _29069 = _1240 - _29011;
                        highp vec2 _29072 = _29016 * vec2(0.5);
                        highp float _29531 = min(_29072.x, _29072.y);
                        highp float _29534 = min(uShapeData[47], _29531);
                        highp vec2 _29538 = abs(_29069) - _29072;
                        highp vec2 _29541 = _29538 + vec2(_29534);
                        highp float _29566 = min(uShapeData[48], _29531);
                        highp vec2 _29573 = _29538 + vec2(_29566);
                        _32272 = mix((min(max(_29541.x, _29541.y), 0.0) + length(max(_29541, vec2(0.0)))) - _29534, (min(max(_29573.x, _29573.y), 0.0) + length(max(_29573, vec2(0.0)))) - _29566, smoothstep(-2.0, 2.0, _29069.y));
                        break;
                    }
                }
            }
            _32272 = 0.0;
            break;
        } while(false);
        highp float _29596 = max(uOpticalProps.w - abs(_28893 - _32272), 0.0);
        highp float _29607 = min(_28893, _32272) - (((_29596 * _29596) * 0.25) / _26245);
        highp float _29617 = max(uOpticalProps.w - abs(_32272 - _32261), 0.0);
        highp float _29628 = min(_32272, _32261) - (((_29617 * _29617) * 0.25) / _26245);
        highp float _29638 = max(uOpticalProps.w - abs(_29628 - _32250), 0.0);
        highp float _29649 = min(_29628, _32250) - (((_29638 * _29638) * 0.25) / _26245);
        highp float _29659 = max(uOpticalProps.w - abs(_29649 - _32239), 0.0);
        highp float _29670 = min(_29649, _32239) - (((_29659 * _29659) * 0.25) / _26245);
        highp float _29680 = max(uOpticalProps.w - abs(_29670 - _32228), 0.0);
        highp float _29691 = min(_29670, _32228) - (((_29680 * _29680) * 0.25) / _26245);
        highp float _29701 = max(uOpticalProps.w - abs(_29691 - _32222), 0.0);
        highp float _29712 = min(_29691, _32222) - (((_29701 * _29701) * 0.25) / _26245);
        highp float _29722 = max(uOpticalProps.w - abs(_29712 - _32216), 0.0);
        if (_1190 == 7)
        {
            _32289 = mix(_29607, min(_29712, _32216) - (((_29722 * _29722) * 0.25) / _26245), 0.5);
            break;
        }
        highp vec2 _29746 = vec2(uShapeData[50], uShapeData[51]);
        highp vec2 _29751 = vec2(uShapeData[52], uShapeData[53]);
        highp float _32283 = 0.0;
        do
        {
            if (uShapeData[49] == 1.0)
            {
                highp vec2 _29780 = _1240 - _29746;
                highp vec2 _29783 = _29751 * vec2(0.5);
                highp float _32282 = 0.0;
                do
                {
                    if (uShapeData[54] == uShapeData[55])
                    {
                        highp float _29923 = min(_29783.x, _29783.y);
                        highp float _29926 = min(uShapeData[54], _29923);
                        highp float _29930 = min(_29926 * 1.52799999713897705078125, _29923);
                        highp float _29939 = log2(clamp(1.0 - (0.292893230915069580078125 * (_29926 / max(_29930, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                        highp float _29940 = (-1.0) / _29939;
                        highp vec2 _29965 = (abs(_29780) - _29783) + vec2(_29930);
                        highp vec2 _29968 = max(_29965, vec2(0.0));
                        highp float _29973 = max(_29968.x, _29968.y);
                        highp float _32281 = 0.0;
                        if (_29973 > 9.9999997473787516355514526367188e-05)
                        {
                            highp vec2 _29980 = _29968 / vec2(_29973);
                            _32281 = _29973 * exp2(((-1.0) * _29939) * log2(max(exp2(_29940 * log2(max(_29980.x, 9.9999997473787516355514526367188e-05))) + exp2(_29940 * log2(max(_29980.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                        }
                        else
                        {
                            _32281 = 0.0;
                        }
                        _32282 = (min(max(_29965.x, _29965.y), 0.0) + _32281) - _29930;
                        break;
                    }
                    highp float _29855 = min(_29783.x, _29783.y);
                    highp float _29858 = min(uShapeData[54], _29855);
                    highp float _29861 = min(uShapeData[55], _29855);
                    highp float _29865 = min(_29858 * 1.52799999713897705078125, _29855);
                    highp float _29874 = log2(clamp(1.0 - (0.292893230915069580078125 * (_29858 / max(_29865, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                    highp float _29875 = (-1.0) / _29874;
                    highp vec2 _30046 = abs(_29780) - _29783;
                    highp vec2 _30049 = _30046 + vec2(_29865);
                    highp vec2 _30052 = max(_30049, vec2(0.0));
                    highp float _30057 = max(_30052.x, _30052.y);
                    highp float _32278 = 0.0;
                    if (_30057 > 9.9999997473787516355514526367188e-05)
                    {
                        highp vec2 _30064 = _30052 / vec2(_30057);
                        _32278 = _30057 * exp2(((-1.0) * _29874) * log2(max(exp2(_29875 * log2(max(_30064.x, 9.9999997473787516355514526367188e-05))) + exp2(_29875 * log2(max(_30064.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                    }
                    else
                    {
                        _32278 = 0.0;
                    }
                    highp float _29884 = min(_29861 * 1.52799999713897705078125, _29855);
                    highp float _29893 = log2(clamp(1.0 - (0.292893230915069580078125 * (_29861 / max(_29884, 9.9999997473787516355514526367188e-05))), 0.5, 0.99989998340606689453125));
                    highp float _29894 = (-1.0) / _29893;
                    highp vec2 _30133 = _30046 + vec2(_29884);
                    highp vec2 _30136 = max(_30133, vec2(0.0));
                    highp float _30141 = max(_30136.x, _30136.y);
                    highp float _32280 = 0.0;
                    if (_30141 > 9.9999997473787516355514526367188e-05)
                    {
                        highp vec2 _30148 = _30136 / vec2(_30141);
                        _32280 = _30141 * exp2(((-1.0) * _29893) * log2(max(exp2(_29894 * log2(max(_30148.x, 9.9999997473787516355514526367188e-05))) + exp2(_29894 * log2(max(_30148.y, 9.9999997473787516355514526367188e-05))), 9.9999997473787516355514526367188e-05)));
                    }
                    else
                    {
                        _32280 = 0.0;
                    }
                    _32282 = mix((min(max(_30049.x, _30049.y), 0.0) + _32278) - _29865, (min(max(_30133.x, _30133.y), 0.0) + _32280) - _29884, smoothstep(-2.0, 2.0, _29780.y));
                    break;
                } while(false);
                _32283 = _32282;
                break;
            }
            else
            {
                if (uShapeData[49] == 2.0)
                {
                    highp vec2 _29793 = _1240 - _29746;
                    highp vec2 _30208 = max(_29751 * vec2(0.5), vec2(9.9999997473787516355514526367188e-05));
                    highp float _30219 = length(_29793 * (vec2(1.0) / _30208));
                    _32283 = (_30219 * (_30219 - 1.0)) / max(length(_29793 * (vec2(1.0) / (_30208 * _30208))), 9.9999997473787516355514526367188e-05);
                    break;
                }
                else
                {
                    if (uShapeData[49] == 3.0)
                    {
                        highp vec2 _29804 = _1240 - _29746;
                        highp vec2 _29807 = _29751 * vec2(0.5);
                        highp float _30266 = min(_29807.x, _29807.y);
                        highp float _30269 = min(uShapeData[54], _30266);
                        highp vec2 _30273 = abs(_29804) - _29807;
                        highp vec2 _30276 = _30273 + vec2(_30269);
                        highp float _30301 = min(uShapeData[55], _30266);
                        highp vec2 _30308 = _30273 + vec2(_30301);
                        _32283 = mix((min(max(_30276.x, _30276.y), 0.0) + length(max(_30276, vec2(0.0)))) - _30269, (min(max(_30308.x, _30308.y), 0.0) + length(max(_30308, vec2(0.0)))) - _30301, smoothstep(-2.0, 2.0, _29804.y));
                        break;
                    }
                }
            }
            _32283 = 0.0;
            break;
        } while(false);
        highp float _30331 = max(uOpticalProps.w - abs(_29607 - _32283), 0.0);
        highp float _30342 = min(_29607, _32283) - (((_30331 * _30331) * 0.25) / _26245);
        highp float _30352 = max(uOpticalProps.w - abs(_32283 - _32272), 0.0);
        highp float _30363 = min(_32283, _32272) - (((_30352 * _30352) * 0.25) / _26245);
        highp float _30373 = max(uOpticalProps.w - abs(_30363 - _32261), 0.0);
        highp float _30384 = min(_30363, _32261) - (((_30373 * _30373) * 0.25) / _26245);
        highp float _30394 = max(uOpticalProps.w - abs(_30384 - _32250), 0.0);
        highp float _30405 = min(_30384, _32250) - (((_30394 * _30394) * 0.25) / _26245);
        highp float _30415 = max(uOpticalProps.w - abs(_30405 - _32239), 0.0);
        highp float _30426 = min(_30405, _32239) - (((_30415 * _30415) * 0.25) / _26245);
        highp float _30436 = max(uOpticalProps.w - abs(_30426 - _32228), 0.0);
        highp float _30447 = min(_30426, _32228) - (((_30436 * _30436) * 0.25) / _26245);
        highp float _30457 = max(uOpticalProps.w - abs(_30447 - _32222), 0.0);
        highp float _30468 = min(_30447, _32222) - (((_30457 * _30457) * 0.25) / _26245);
        highp float _30478 = max(uOpticalProps.w - abs(_30468 - _32216), 0.0);
        highp float _30489 = min(_30468, _32216) - (((_30478 * _30478) * 0.25) / _26245);
        if (_1190 == 8)
        {
            _32289 = mix(_30342, _30489, 0.5);
            break;
        }
        _32289 = mix(_30342, _30489, 0.5);
        break;
    } while(false);
    highp float _1253 = uShapeSettings.y * 0.666666686534881591796875;
    highp float _1254 = (_32052 - _32131) / _1253;
    highp float _1261 = (_32210 - _32289) / _1253;
    highp float _1270 = sqrt((_1254 * _1254) + (_1261 * _1261));
    highp float _32290 = 0.0;
    if (_1270 > 0.100000001490116119384765625)
    {
        _32290 = _31973 / _1270;
    }
    else
    {
        _32290 = _31973;
    }
    highp float _32293 = 0.0;
    highp float _32296 = 0.0;
    if (uNativeEdge > 1.5)
    {
        _32296 = _32290 - max(1.0, _1199);
        _32293 = max(1.5, 1.25 * uShapeSettings.y);
    }
    else
    {
        highp float _32294 = 0.0;
        highp float _32297 = 0.0;
        if (uNativeEdge > 0.5)
        {
            _32297 = _32290 - max(1.0, _1199);
            _32294 = max(1.5, 0.85000002384185791015625 * uShapeSettings.y);
        }
        else
        {
            _32297 = _32290;
            _32294 = 1.5 * max(1.0, uShapeSettings.y);
        }
        _32296 = _32297;
        _32293 = _32294;
    }
    highp vec2 _32291 = vec2(0.0);
    if (_1270 > 9.9999997473787516355514526367188e-05)
    {
        _32291 = vec2(_1254, _1261) / vec2(_1270);
    }
    else
    {
        _32291 = vec2(0.0);
    }
    highp float _1339 = smoothstep(_32293 * 0.5, _32293 * (-0.5), _32296);
    if (_1339 < 0.00999999977648258209228515625)
    {
        fragColor = vec4(clamp((_32291 * 0.5) + vec2(0.5), vec2(0.0), vec2(1.0)), 0.0, 0.0);
    }
    else
    {
        if (uOpticalProps.z <= 0.0)
        {
            fragColor = vec4(clamp((_32291 * 0.5) + vec2(0.5), vec2(0.0), vec2(1.0)), 0.0, 0.0);
        }
        else
        {
            highp float _1372 = max(uOpticalProps.z + _32296, 0.0) / uOpticalProps.z;
            highp vec3 _1391 = normalize(vec3(_1254 * _1372, _1261 * _1372, sqrt(max(0.0, 1.0 - (_1372 * _1372)))));
            if (_32296 >= 0.0)
            {
                highp vec2 _1398 = _1391.xy;
                bvec2 _32352 = bvec2(length(_1398) > 9.9999997473787516355514526367188e-05);
                fragColor = vec4(clamp((vec2(_32352.x ? _1398.x : _32291.x, _32352.y ? _1398.y : _32291.y) * 0.5) + vec2(0.5), vec2(0.0), vec2(1.0)), 0.0, _1339);
            }
            else
            {
                highp float _32298 = 0.0;
                if (uOpticalProps.z > 0.0)
                {
                    _32298 = clamp(clamp(-_32296, 0.0, uOpticalProps.z) / uOpticalProps.z, 0.0, 1.0);
                }
                else
                {
                    _32298 = 0.0;
                }
                fragColor = vec4(clamp((_1391.xy * 0.5) + vec2(0.5), vec2(0.0), vec2(1.0)), _32298, _1339);
            }
        }
    }
}

