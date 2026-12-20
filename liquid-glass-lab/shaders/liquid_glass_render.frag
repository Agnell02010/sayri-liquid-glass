#version 300 es
precision mediump float;
precision highp int;

float _5182 = 0.0;
vec4 _5183 = vec4(0.0);

uniform highp sampler2D uBackgroundTexture;
uniform highp vec4 uBackgroundFallback;
uniform highp vec4 uFrost;
uniform highp vec4 uOpticalProps;
uniform highp vec3 uLightConfig;
uniform highp vec2 uSize;
uniform highp vec2 uCaptureOffset;
uniform highp vec2 uGeometryOffset;
uniform highp vec2 uGeometrySize;
uniform highp sampler2D uGeometryTexture;
uniform highp float uLensModel;
uniform highp vec4 uEdgeConfig;
uniform highp float uPinchStrength;
uniform highp vec3 uRimConfig;
uniform highp vec4 uGlassColor;
uniform highp float uBodyMode;
uniform highp float uWhitenGated;
uniform highp float uWhiten;
uniform highp float uBodyShade;
uniform highp vec2 uLightDirection;
uniform highp float uTouchIntensity;
uniform highp vec2 uTouchPosition;
uniform highp float uPlatformViewMode;

in highp vec2 _fragCoord;
layout(location = 0) out highp vec4 fragColor;

void main()
{
    highp vec2 _753 = vec2(1.0) / uSize;
    highp vec2 _758 = _fragCoord + uCaptureOffset;
    highp vec2 _760 = _758 * _753;
    highp vec2 _772 = clamp((_fragCoord - uGeometryOffset) / uGeometrySize, vec2(0.0), vec2(1.0));
    highp vec4 _777 = texture(uGeometryTexture, _772);
    highp float _779 = _777.w;
    if (_779 < 0.00999999977648258209228515625)
    {
        fragColor = vec4(0.0);
    }
    else
    {
        highp vec2 _2724 = _777.xy * 2.0;
        highp vec2 _2726 = _2724 - vec2(1.0);
        highp float _795 = dot(_2726, _2726);
        highp float _800 = sqrt(max(0.0, 1.0 - _795));
        highp float _804 = _2726.x;
        highp float _2731 = _777.z;
        highp float _2737 = sqrt(max(0.0, _2731 * (2.0 - _2731)));
        highp float _815 = uOpticalProps.z * 8.0;
        bool _818 = uLensModel > 0.5;
        highp vec2 _4910 = vec2(0.0);
        if (_818)
        {
            _4910 = (((vec2(1.0) - _2724) * (uOpticalProps.x - 1.0)) * length(_2726)) * _815;
        }
        else
        {
            highp vec3 _844 = refract(vec3(0.0, 0.0, -1.0), vec3(_804, _2726.y, _800), 1.0 / max(uOpticalProps.x, 0.001000000047497451305389404296875));
            _4910 = _844.xy * (((_2737 * uOpticalProps.z) + _815) / max(0.001000000047497451305389404296875, abs(_844.z)));
        }
        highp vec2 _861 = _4910 * uOpticalProps.w;
        highp float _868 = 0.5 * min(uGeometrySize.x, uGeometrySize.y);
        highp float _871 = length(_861);
        highp vec2 _4911 = vec2(0.0);
        if (_871 > _868)
        {
            _4911 = _861 * (_868 / _871);
        }
        else
        {
            _4911 = _861;
        }
        highp float _888 = _2731 * uOpticalProps.z;
        highp float _901 = max(0.100000001490116119384765625, uEdgeConfig.z);
        highp float _905 = 3.0 * _901;
        highp float _909 = _888 / _905;
        highp float _913 = _901 * 144.0;
        highp float _916 = step(_913, uGeometrySize.y);
        bool _924 = uPinchStrength > 0.001000000047497451305389404296875;
        highp vec2 _4912 = vec2(0.0);
        highp float _4962 = 0.0;
        highp vec2 _4977 = vec2(0.0);
        if (_818 && _924)
        {
            highp vec2 _4913 = vec2(0.0);
            highp float _4963 = 0.0;
            highp vec2 _4978 = vec2(0.0);
            if (_916 < 0.5)
            {
                _4978 = vec2(0.0);
                _4963 = 0.0;
                _4913 = mix(_4911, (((vec2(1.0) - _2724) / vec2(max(length(_2726), 9.9999997473787516355514526367188e-05))) * (_901 * 14.40000057220458984375)) * (smoothstep(0.3499999940395355224609375, 0.75, _909) * (1.0 - smoothstep(1.14999997615814208984375, 1.75, _909))), vec2(clamp(uPinchStrength, 0.0, 1.0)));
            }
            else
            {
                highp float _970 = clamp(uPinchStrength * 2.857142925262451171875, 0.0, 1.0);
                highp vec2 _974 = _772 - vec2(0.5);
                highp float _981 = _974.x;
                highp float _1008 = smoothstep(0.319999992847442626953125, 0.699999988079071044921875, clamp(1.0 - (((0.5 - abs(_981)) * uGeometrySize.x) / max(uGeometrySize.y * 0.651400029659271240234375, 1.0)), 0.0, 1.0));
                highp float _1013 = ((1.0 - smoothstep(0.660000026226043701171875, 0.790000021457672119140625, (abs(_974) * 2.0).y)) * _1008) * _970;
                highp vec2 _1032 = (vec2(1.0) - _2724) / vec2(max(length(_2726), 9.9999997473787516355514526367188e-05));
                highp vec2 _1062 = -_1032;
                _4978 = vec2(((-((_981 >= 0.0) ? 1.0 : (-1.0))) * (_901 * 16.799999237060546875)) * (smoothstep(0.449999988079071044921875, 1.14999997615814208984375, _909) * (1.0 - smoothstep(2.599999904632568359375, 9.3999996185302734375, _909))), ((-31.1999988555908203125) * (_974.y * _901)) * (smoothstep(0.449999988079071044921875, 1.25, _909) * (1.0 - smoothstep(2.2000000476837158203125, 9.0, _909)))) * _1013;
                _4963 = _1013;
                _4913 = mix(_4911, ((_1032 * (vec2(3.900000095367431640625 + (1.2000000476837158203125 * _1008), 3.900000095367431640625 * _1008) * _905)) * (smoothstep(0.2199999988079071044921875, 0.550000011920928955078125, _909) * (1.0 - smoothstep(0.949999988079071044921875, 1.35000002384185791015625, _909)))) + (((vec2(_1062.x, _1062.y * 0.3499999940395355224609375) * (_901 * 7.799999713897705078125)) * (smoothstep(1.35000002384185791015625, 4.400000095367431640625, _909) * (1.0 - smoothstep(5.400000095367431640625, 7.80000019073486328125, _909)))) * _1008), vec2(_970));
            }
            _4977 = _4978;
            _4962 = _4963;
            _4912 = _4913;
        }
        else
        {
            _4977 = vec2(0.0);
            _4962 = 0.0;
            _4912 = _4911;
        }
        bool _1143 = false;
        if (_818)
        {
            _1143 = uFrost.x <= 0.0;
        }
        else
        {
            _1143 = _818;
        }
        bool _1148 = uRimConfig.x > 0.001000000047497451305389404296875;
        bool _1159 = false;
        if (!_1148)
        {
            bool _1158 = false;
            if (_1143)
            {
                _1158 = uRimConfig.y > 0.001000000047497451305389404296875;
            }
            else
            {
                _1158 = _1143;
            }
            _1159 = _1158;
        }
        else
        {
            _1159 = _1148;
        }
        highp float _4926 = 0.0;
        highp vec2 _4941 = vec2(0.0);
        if (_1159)
        {
            highp float _1174 = (1.0 - smoothstep(0.75 * _901, 2.0 * _901, _888)) * (1.0 - step(0.999000012874603271484375, _2737));
            highp vec2 _4942 = vec2(0.0);
            if ((_916 < 0.5) || (uPinchStrength <= 0.001000000047497451305389404296875))
            {
                _4942 = mix(_4912, (_2726 / vec2(max(length(_2726), 9.9999997473787516355514526367188e-05))) * (2.5 * _901), vec2(_1174));
            }
            else
            {
                _4942 = _4912;
            }
            _4941 = _4942;
            _4926 = _1174;
        }
        else
        {
            _4941 = _4912;
            _4926 = 0.0;
        }
        highp vec2 _4947 = vec2(0.0);
        if (_924)
        {
            highp vec2 _1205 = _772 - vec2(0.5);
            highp vec2 _1209 = abs(_1205) * 2.0;
            highp float _1212 = _1209.x;
            highp float _1215 = _1212 * _1212;
            highp float _1222 = _1209.y;
            highp float _1225 = _1222 * _1222;
            highp float _1240 = smoothstep(0.0, 1.0, sqrt(sqrt((_1215 * _1215) + (_1225 * _1225))));
            highp vec2 _4930 = vec2(0.0);
            if (_818 && (_916 > 0.5))
            {
                highp float _1255 = 1.0 - step(_901 * 168.0, uGeometrySize.y);
                _4930 = vec2(0.0, (((_1205.y * (1.0 - smoothstep(0.4799999892711639404296875, 0.839999973773956298828125, clamp(1.0 - (((0.5 - abs(_1205.x)) * uGeometrySize.x) / max(uGeometrySize.y * 0.651400029659271240234375, 1.0)), 0.0, 1.0)))) * (smoothstep(mix(0.4199999868869781494140625, 0.2599999904632568359375, _1255), mix(0.7400000095367431640625, 0.660000026226043701171875, _1255), _1222) * smoothstep(1.35000002384185791015625, 5.19999980926513671875, _909))) * uPinchStrength) * ((mix(0.24500000476837158203125, 0.37999999523162841796875, _1255) * uGeometrySize.y) * _753.y)) * (1.0 - _4926);
            }
            else
            {
                highp vec2 _4931 = vec2(0.0);
                if (_818)
                {
                    _4931 = ((((vec2(_1205.x, _1205.y * (1.0 - (0.319999992847442626953125 * smoothstep(0.550000011920928955078125, 0.920000016689300537109375, _1212)))) * _1240) * smoothstep(1.7999999523162841796875, 5.19999980926513671875, _909)) * uPinchStrength) * (_753 * (_901 * 46.5))) * (_779 * (1.0 - _4926));
                }
                else
                {
                    _4931 = (((_1205 * _1240) * uPinchStrength) * 0.02500000037252902984619140625) * (_779 * (1.0 - _4926));
                }
                _4930 = _4931;
            }
            _4947 = clamp(_760 + _4930, vec2(0.001000000047497451305389404296875), vec2(0.999000012874603271484375));
        }
        else
        {
            _4947 = _760;
        }
        highp float _4934 = 0.0;
        if (_818)
        {
            _4934 = _916 * clamp(uPinchStrength * 0.89999997615814208984375, 0.0, 0.36000001430511474609375);
        }
        else
        {
            _4934 = 0.0;
        }
        highp float _1404 = max(uOpticalProps.y, _4934);
        bool _1407 = uFrost.x > 0.0;
        highp vec4 _5000 = vec4(0.0);
        if (_1407 && (_4926 <= 0.0))
        {
            highp vec4 _1416 = texture(uBackgroundTexture, _4947);
            highp float _1417 = _1416.w;
            highp float _4999 = 0.0;
            if (uBackgroundFallback.w > 0.0)
            {
                _4999 = _1417 + (uBackgroundFallback.w * (1.0 - _1417));
            }
            else
            {
                _4999 = _1417;
            }
            _5000 = vec4(0.0, 0.0, 0.0, _4999);
        }
        else
        {
            bool _1437 = _795 < 9.9999997473787516355514526367188e-05;
            bool _1444 = false;
            if (_1437)
            {
                _1444 = dot(_4941, _4941) < 9.9999997473787516355514526367188e-05;
            }
            else
            {
                _1444 = _1437;
            }
            highp vec4 _5001 = vec4(0.0);
            if (_1444)
            {
                highp vec2 _2759 = (_4947 * uSize) - vec2(0.5);
                highp vec2 _2761 = fract(_2759);
                highp vec2 _2763 = floor(_2759);
                highp vec4 _2776 = texture(uBackgroundTexture, (_2763 + vec2(0.5)) * _753);
                highp vec4 _2783 = texture(uBackgroundTexture, (_2763 + vec2(1.5, 0.5)) * _753);
                highp vec4 _2790 = texture(uBackgroundTexture, (_2763 + vec2(0.5, 1.5)) * _753);
                highp vec4 _2797 = texture(uBackgroundTexture, (_2763 + vec2(1.5)) * _753);
                highp vec4 _2802 = vec4(_2761.x);
                highp vec4 _2815 = mix(mix(_2776, _2783, _2802), mix(_2790, _2797, _2802), vec4(_2761.y));
                highp vec4 _4998 = vec4(0.0);
                if (uBackgroundFallback.w > 0.0)
                {
                    highp float _2826 = _2815.w;
                    highp float _2827 = 1.0 - _2826;
                    _4998 = vec4(_2815.xyz + ((uBackgroundFallback.xyz * uBackgroundFallback.w) * _2827), _2826 + (uBackgroundFallback.w * _2827));
                }
                else
                {
                    _4998 = _2815;
                }
                _5001 = _4998;
            }
            else
            {
                highp vec4 _5002 = vec4(0.0);
                if (_1404 < 0.00999999977648258209228515625)
                {
                    highp vec2 _1464 = _4947 + (_4941 * _753);
                    highp vec2 _2869 = (_1464 * uSize) - vec2(0.5);
                    highp vec2 _2871 = fract(_2869);
                    highp vec2 _2873 = floor(_2869);
                    highp vec4 _2886 = texture(uBackgroundTexture, (_2873 + vec2(0.5)) * _753);
                    highp vec4 _2893 = texture(uBackgroundTexture, (_2873 + vec2(1.5, 0.5)) * _753);
                    highp vec4 _2900 = texture(uBackgroundTexture, (_2873 + vec2(0.5, 1.5)) * _753);
                    highp vec4 _2907 = texture(uBackgroundTexture, (_2873 + vec2(1.5)) * _753);
                    highp vec4 _2912 = vec4(_2871.x);
                    highp vec4 _2925 = mix(mix(_2886, _2893, _2912), mix(_2900, _2907, _2912), vec4(_2871.y));
                    bool _2928 = uBackgroundFallback.w > 0.0;
                    highp vec4 _4990 = vec4(0.0);
                    if (_2928)
                    {
                        highp float _2936 = _2925.w;
                        highp float _2937 = 1.0 - _2936;
                        _4990 = vec4(_2925.xyz + ((uBackgroundFallback.xyz * uBackgroundFallback.w) * _2937), _2936 + (uBackgroundFallback.w * _2937));
                    }
                    else
                    {
                        _4990 = _2925;
                    }
                    highp vec4 _5003 = vec4(0.0);
                    if (_4926 > 0.0)
                    {
                        highp vec2 _1493 = ((vec2(-_2726.y, _804) / vec2(max(length(_2726), 9.9999997473787516355514526367188e-05))) * (1.5 * _901)) * _753;
                        highp vec2 _2979 = ((_1464 + _1493) * uSize) - vec2(0.5);
                        highp vec2 _2981 = fract(_2979);
                        highp vec2 _2983 = floor(_2979);
                        highp vec4 _2996 = texture(uBackgroundTexture, (_2983 + vec2(0.5)) * _753);
                        highp vec4 _3003 = texture(uBackgroundTexture, (_2983 + vec2(1.5, 0.5)) * _753);
                        highp vec4 _3010 = texture(uBackgroundTexture, (_2983 + vec2(0.5, 1.5)) * _753);
                        highp vec4 _3017 = texture(uBackgroundTexture, (_2983 + vec2(1.5)) * _753);
                        highp vec4 _3022 = vec4(_2981.x);
                        highp vec4 _3035 = mix(mix(_2996, _3003, _3022), mix(_3010, _3017, _3022), vec4(_2981.y));
                        highp vec4 _4992 = vec4(0.0);
                        if (_2928)
                        {
                            highp float _3046 = _3035.w;
                            highp float _3047 = 1.0 - _3046;
                            _4992 = vec4(_3035.xyz + ((uBackgroundFallback.xyz * uBackgroundFallback.w) * _3047), _3046 + (uBackgroundFallback.w * _3047));
                        }
                        else
                        {
                            _4992 = _3035;
                        }
                        highp vec2 _3089 = ((_1464 - _1493) * uSize) - vec2(0.5);
                        highp vec2 _3091 = fract(_3089);
                        highp vec2 _3093 = floor(_3089);
                        highp vec4 _3106 = texture(uBackgroundTexture, (_3093 + vec2(0.5)) * _753);
                        highp vec4 _3113 = texture(uBackgroundTexture, (_3093 + vec2(1.5, 0.5)) * _753);
                        highp vec4 _3120 = texture(uBackgroundTexture, (_3093 + vec2(0.5, 1.5)) * _753);
                        highp vec4 _3127 = texture(uBackgroundTexture, (_3093 + vec2(1.5)) * _753);
                        highp vec4 _3132 = vec4(_3091.x);
                        highp vec4 _3145 = mix(mix(_3106, _3113, _3132), mix(_3120, _3127, _3132), vec4(_3091.y));
                        highp vec4 _4993 = vec4(0.0);
                        if (_2928)
                        {
                            highp float _3156 = _3145.w;
                            highp float _3157 = 1.0 - _3156;
                            _4993 = vec4(_3145.xyz + ((uBackgroundFallback.xyz * uBackgroundFallback.w) * _3157), _3156 + (uBackgroundFallback.w * _3157));
                        }
                        else
                        {
                            _4993 = _3145;
                        }
                        _5003 = mix(_4990, (_4990 + (_4992 + _4993)) * vec4(0.3333333432674407958984375), vec4(_4926));
                    }
                    else
                    {
                        _5003 = _4990;
                    }
                    _5002 = _5003;
                }
                else
                {
                    highp vec4 _5004 = vec4(0.0);
                    if (((_916 > 0.5) && _818) && _924)
                    {
                        highp vec2 _3199 = ((_4947 + (_4941 * _753)) * uSize) - vec2(0.5);
                        highp vec2 _3201 = fract(_3199);
                        highp vec2 _3203 = floor(_3199);
                        highp vec4 _3216 = texture(uBackgroundTexture, (_3203 + vec2(0.5)) * _753);
                        highp vec4 _3223 = texture(uBackgroundTexture, (_3203 + vec2(1.5, 0.5)) * _753);
                        highp vec4 _3230 = texture(uBackgroundTexture, (_3203 + vec2(0.5, 1.5)) * _753);
                        highp vec4 _3237 = texture(uBackgroundTexture, (_3203 + vec2(1.5)) * _753);
                        highp vec4 _3242 = vec4(_3201.x);
                        highp vec4 _3255 = mix(mix(_3216, _3223, _3242), mix(_3230, _3237, _3242), vec4(_3201.y));
                        bool _3258 = uBackgroundFallback.w > 0.0;
                        highp vec4 _4954 = vec4(0.0);
                        if (_3258)
                        {
                            highp float _3266 = _3255.w;
                            highp float _3267 = 1.0 - _3266;
                            _4954 = vec4(_3255.xyz + ((uBackgroundFallback.xyz * uBackgroundFallback.w) * _3267), _3266 + (uBackgroundFallback.w * _3267));
                        }
                        else
                        {
                            _4954 = _3255;
                        }
                        highp float _1555 = (_4962 * smoothstep(0.449999988079071044921875, 1.14999997615814208984375, _909)) * (1.0 - _4926);
                        highp vec4 _5005 = vec4(0.0);
                        if (_1555 > 0.001000000047497451305389404296875)
                        {
                            highp vec4 _1581 = texture(uBackgroundTexture, clamp(((uGeometryOffset + (vec2((_772.x >= 0.5) ? 0.2599999904632568359375 : 0.7400000095367431640625, 0.180000007152557373046875) * uGeometrySize)) + uCaptureOffset) * _753, vec2(0.001000000047497451305389404296875), vec2(0.999000012874603271484375)));
                            highp vec3 _1582 = _1581.xyz;
                            highp float _1587 = 1.0 - step(0.3499999940395355224609375, dot(_1582, vec3(0.2125999927520751953125, 0.715200006961822509765625, 0.072200000286102294921875)));
                            highp vec2 _3309 = (clamp(_760 + (_4977 * _753), vec2(0.001000000047497451305389404296875), vec2(0.999000012874603271484375)) * uSize) - vec2(0.5);
                            highp vec2 _3311 = fract(_3309);
                            highp vec2 _3313 = floor(_3309);
                            highp vec4 _3326 = texture(uBackgroundTexture, (_3313 + vec2(0.5)) * _753);
                            highp vec4 _3333 = texture(uBackgroundTexture, (_3313 + vec2(1.5, 0.5)) * _753);
                            highp vec4 _3340 = texture(uBackgroundTexture, (_3313 + vec2(0.5, 1.5)) * _753);
                            highp vec4 _3347 = texture(uBackgroundTexture, (_3313 + vec2(1.5)) * _753);
                            highp vec4 _3352 = vec4(_3311.x);
                            highp vec4 _3365 = mix(mix(_3326, _3333, _3352), mix(_3340, _3347, _3352), vec4(_3311.y));
                            highp vec4 _4983 = vec4(0.0);
                            if (_3258)
                            {
                                _4983 = vec4(_3365.xyz + ((uBackgroundFallback.xyz * uBackgroundFallback.w) * (1.0 - _3365.w)), _5182);
                            }
                            else
                            {
                                _4983 = _3365;
                            }
                            highp vec3 _1609 = _4983.xyz;
                            highp float _1612 = length(_1609 - _1582);
                            highp float _1621 = max(_4983.x, max(_4983.y, _4983.z));
                            highp float _1632 = _1621 - min(_4983.x, min(_4983.y, _4983.z));
                            highp float _1639 = smoothstep(0.07999999821186065673828125, 0.180000007152557373046875, _1632);
                            highp float _1646 = max(smoothstep(0.37999999523162841796875, 0.550000011920928955078125, _1621), _1639);
                            highp float _1673 = (_1404 * 0.7200000286102294921875) * mix(max(smoothstep(0.2199999988079071044921875, 0.4000000059604644775390625, _1612), smoothstep(0.0500000007450580596923828125, 0.14000000059604644775390625, _1632)), _1646, _1587);
                            highp vec3 _4989 = vec3(0.0);
                            if (_1673 > 0.00200000009499490261077880859375)
                            {
                                highp vec2 _3419 = (clamp(_760 + ((_4977 * (1.0 + _1673)) * _753), vec2(0.001000000047497451305389404296875), vec2(0.999000012874603271484375)) * uSize) - vec2(0.5);
                                highp vec2 _3421 = fract(_3419);
                                highp vec2 _3423 = floor(_3419);
                                highp vec4 _3436 = texture(uBackgroundTexture, (_3423 + vec2(0.5)) * _753);
                                highp vec4 _3443 = texture(uBackgroundTexture, (_3423 + vec2(1.5, 0.5)) * _753);
                                highp vec4 _3450 = texture(uBackgroundTexture, (_3423 + vec2(0.5, 1.5)) * _753);
                                highp vec4 _3457 = texture(uBackgroundTexture, (_3423 + vec2(1.5)) * _753);
                                highp vec4 _3462 = vec4(_3421.x);
                                highp vec4 _3475 = mix(mix(_3436, _3443, _3462), mix(_3450, _3457, _3462), vec4(_3421.y));
                                highp vec4 _4985 = vec4(0.0);
                                if (_3258)
                                {
                                    _4985 = vec4(_3475.xyz + ((uBackgroundFallback.xyz * uBackgroundFallback.w) * (1.0 - _3475.w)), _5182);
                                }
                                else
                                {
                                    _4985 = _3475;
                                }
                                highp vec2 _3529 = (clamp(_760 + ((_4977 * (1.0 - _1673)) * _753), vec2(0.001000000047497451305389404296875), vec2(0.999000012874603271484375)) * uSize) - vec2(0.5);
                                highp vec2 _3531 = fract(_3529);
                                highp vec2 _3533 = floor(_3529);
                                highp vec4 _3546 = texture(uBackgroundTexture, (_3533 + vec2(0.5)) * _753);
                                highp vec4 _3553 = texture(uBackgroundTexture, (_3533 + vec2(1.5, 0.5)) * _753);
                                highp vec4 _3560 = texture(uBackgroundTexture, (_3533 + vec2(0.5, 1.5)) * _753);
                                highp vec4 _3567 = texture(uBackgroundTexture, (_3533 + vec2(1.5)) * _753);
                                highp vec4 _3572 = vec4(_3531.x);
                                highp vec4 _3585 = mix(mix(_3546, _3553, _3572), mix(_3560, _3567, _3572), vec4(_3531.y));
                                highp vec4 _4986 = vec4(0.0);
                                if (_3258)
                                {
                                    _4986 = vec4(_3585.xyz + ((uBackgroundFallback.xyz * uBackgroundFallback.w) * (1.0 - _3585.w)), _5182);
                                }
                                else
                                {
                                    _4986 = _3585;
                                }
                                highp float _1729 = mix(1.0, smoothstep(0.039999999105930328369140625, 0.119999997317790985107421875, min(dot(_4985.xyz, vec3(0.2125999927520751953125, 0.715200006961822509765625, 0.072200000286102294921875)), dot(_4986.xyz, vec3(0.2125999927520751953125, 0.715200006961822509765625, 0.072200000286102294921875)))), _1587);
                                highp vec3 _4718 = _1609;
                                _4718.x = mix(_4983.x, _4985.x, _1729);
                                _4718.z = mix(_4983.z, _4986.z, _1729);
                                _4989 = _4718;
                            }
                            else
                            {
                                _4989 = _1609;
                            }
                            _5005 = vec4(mix(_4954.xyz, _4989, vec3(mix(max(smoothstep(0.23999999463558197021484375, 0.4199999868869781494140625, _1612), _1639), _1646 * smoothstep(0.0500000007450580596923828125, 0.119999997317790985107421875, dot(_4954.xyz, vec3(0.2125999927520751953125, 0.715200006961822509765625, 0.072200000286102294921875))), _1587) * _1555)), _4954.w);
                        }
                        else
                        {
                            _5005 = _4954;
                        }
                        _5004 = _5005;
                    }
                    else
                    {
                        highp vec2 _3639 = ((_4947 + (_4941 * _753)) * uSize) - vec2(0.5);
                        highp vec2 _3641 = fract(_3639);
                        highp vec2 _3643 = floor(_3639);
                        highp vec4 _3656 = texture(uBackgroundTexture, (_3643 + vec2(0.5)) * _753);
                        highp vec4 _3663 = texture(uBackgroundTexture, (_3643 + vec2(1.5, 0.5)) * _753);
                        highp vec4 _3670 = texture(uBackgroundTexture, (_3643 + vec2(0.5, 1.5)) * _753);
                        highp vec4 _3677 = texture(uBackgroundTexture, (_3643 + vec2(1.5)) * _753);
                        highp vec4 _3682 = vec4(_3641.x);
                        highp vec4 _3695 = mix(mix(_3656, _3663, _3682), mix(_3670, _3677, _3682), vec4(_3641.y));
                        bool _3698 = uBackgroundFallback.w > 0.0;
                        highp vec4 _4949 = vec4(0.0);
                        if (_3698)
                        {
                            highp float _3706 = _3695.w;
                            highp float _3707 = 1.0 - _3706;
                            _4949 = vec4(_5182, (_3695.xyz + ((uBackgroundFallback.xyz * uBackgroundFallback.w) * _3707)).y, _5182, _3706 + (uBackgroundFallback.w * _3707));
                        }
                        else
                        {
                            _4949 = _3695;
                        }
                        highp vec2 _1784 = _4941 * (_1404 * 0.5);
                        highp vec2 _3749 = ((_4947 + ((_4941 + _1784) * _753)) * uSize) - vec2(0.5);
                        highp vec2 _3751 = fract(_3749);
                        highp vec2 _3753 = floor(_3749);
                        highp vec4 _3766 = texture(uBackgroundTexture, (_3753 + vec2(0.5)) * _753);
                        highp vec4 _3773 = texture(uBackgroundTexture, (_3753 + vec2(1.5, 0.5)) * _753);
                        highp vec4 _3780 = texture(uBackgroundTexture, (_3753 + vec2(0.5, 1.5)) * _753);
                        highp vec4 _3787 = texture(uBackgroundTexture, (_3753 + vec2(1.5)) * _753);
                        highp vec4 _3792 = vec4(_3751.x);
                        highp vec4 _3805 = mix(mix(_3766, _3773, _3792), mix(_3780, _3787, _3792), vec4(_3751.y));
                        highp vec4 _4952 = vec4(0.0);
                        if (_3698)
                        {
                            _4952 = vec4((_3805.xyz + ((uBackgroundFallback.xyz * uBackgroundFallback.w) * (1.0 - _3805.w))).x, _5182, _5182, _5182);
                        }
                        else
                        {
                            _4952 = _3805;
                        }
                        highp vec2 _3859 = ((_4947 + ((_4941 - _1784) * _753)) * uSize) - vec2(0.5);
                        highp vec2 _3861 = fract(_3859);
                        highp vec2 _3863 = floor(_3859);
                        highp vec4 _3876 = texture(uBackgroundTexture, (_3863 + vec2(0.5)) * _753);
                        highp vec4 _3883 = texture(uBackgroundTexture, (_3863 + vec2(1.5, 0.5)) * _753);
                        highp vec4 _3890 = texture(uBackgroundTexture, (_3863 + vec2(0.5, 1.5)) * _753);
                        highp vec4 _3897 = texture(uBackgroundTexture, (_3863 + vec2(1.5)) * _753);
                        highp vec4 _3902 = vec4(_3861.x);
                        highp vec4 _3915 = mix(mix(_3876, _3883, _3902), mix(_3890, _3897, _3902), vec4(_3861.y));
                        highp vec4 _4953 = vec4(0.0);
                        if (_3698)
                        {
                            _4953 = vec4(_5182, _5182, (_3915.xyz + ((uBackgroundFallback.xyz * uBackgroundFallback.w) * (1.0 - _3915.w))).z, _5182);
                        }
                        else
                        {
                            _4953 = _3915;
                        }
                        _5004 = vec4(_4952.x, _4949.y, _4953.z, _4949.w);
                    }
                    _5002 = _5004;
                }
                _5001 = _5002;
            }
            _5000 = _5001;
        }
        highp vec4 _5039 = vec4(0.0);
        if (_5000.w > 0.001000000047497451305389404296875)
        {
            highp vec3 _1839 = _5000.xyz / vec3(_5000.w);
            highp vec4 _4771 = _5000;
            _4771.x = _1839.x;
            _4771.y = _1839.y;
            _4771.z = _1839.z;
            _5039 = _4771;
        }
        else
        {
            _5039 = _5000;
        }
        highp vec4 _5080 = vec4(0.0);
        if (_1407)
        {
            highp vec2 _1856 = _758 + _4912;
            highp vec2 _1876 = _758 - ((_2726 / vec2(max(length(_2726), 9.9999997473787516355514526367188e-05))) * max(0.0, (4.0 * _901) - _888));
            highp vec3 _5035 = vec3(0.0);
            do
            {
                highp vec2 _3999 = floor(_1876);
                highp float _4001 = _3999.y;
                highp float _4006 = _4001 - mod(_4001 + 1.0, 2.0);
                highp float _4015 = _3999.x;
                highp vec4 _4272 = texture(uBackgroundTexture, (vec2(_4015, _4006) + vec2(0.5)) * _753);
                highp float _4274 = _4272.w;
                highp vec3 _5006 = vec3(0.0);
                if (_4274 > 0.001000000047497451305389404296875)
                {
                    _5006 = _4272.xyz / vec3(_4274);
                }
                else
                {
                    _5006 = _4272.xyz;
                }
                highp vec4 _4300 = texture(uBackgroundTexture, (vec2(_4015, _4006 + 2.0) + vec2(0.5)) * _753);
                highp float _4302 = _4300.w;
                highp vec3 _5007 = vec3(0.0);
                if (_4302 > 0.001000000047497451305389404296875)
                {
                    _5007 = _4300.xyz / vec3(_4302);
                }
                else
                {
                    _5007 = _4300.xyz;
                }
                highp vec3 _4029 = mix(_5006, _5007, vec3(clamp((_1876.y - (_4006 + 0.5)) * 0.5, 0.0, 1.0)));
                if (uFrost.x >= 1.0)
                {
                    _5035 = _4029;
                    break;
                }
                highp float _4038 = max(uFrost.z, 0.300000011920928955078125);
                highp vec2 _4040 = floor(_1856);
                highp float _4042 = _4040.y;
                highp float _4046 = _4042 - mod(_4042, 2.0);
                highp float _4051 = 1.0 / ((2.0 * _4038) * _4038);
                highp float _3966[9] = float[](0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0);
                for (int _5008 = 0; _5008 < 9; )
                {
                    highp float _4066 = ((_4040.x + float(_5008 - 4)) + 0.5) - _1856.x;
                    _3966[_5008] = exp(((-_4066) * _4066) * _4051);
                    _5008++;
                    continue;
                }
                highp float _4082 = uFrost.w - 1.0;
                highp vec3 _5021 = vec3(0.0);
                highp float _5023 = 0.0;
                if (uFrost.z <= 0.300000011920928955078125)
                {
                    highp vec3 _5022 = vec3(0.0);
                    highp float _5024 = 0.0;
                    _5024 = 0.0;
                    _5022 = vec3(0.0);
                    highp vec3 _5032 = vec3(0.0);
                    highp float _5034 = 0.0;
                    for (int _5020 = 0; _5020 <= 1; _5024 = _5034, _5022 = _5032, _5020++)
                    {
                        highp float _4096 = _4046 + (2.0 * float(_5020));
                        highp float _4101 = (_4096 + 0.5) - _1856.y;
                        highp float _4108 = exp(((-_4101) * _4101) * _4051);
                        _5034 = _5024;
                        _5032 = _5022;
                        highp vec3 _4140 = vec3(0.0);
                        highp float _4143 = 0.0;
                        for (int _5027 = 3; _5027 <= 5; _5034 = _4143, _5032 = _4140, _5027++)
                        {
                            highp vec4 _4328 = texture(uBackgroundTexture, (vec2(_4040.x + float(_5027 - 4), _4096) + vec2(0.5)) * _753);
                            highp float _4330 = _4328.w;
                            highp vec3 _5029 = vec3(0.0);
                            if (_4330 > 0.001000000047497451305389404296875)
                            {
                                _5029 = _4328.xyz / vec3(_4330);
                            }
                            else
                            {
                                _5029 = _4328.xyz;
                            }
                            highp float _4135 = (_4108 * _3966[_5027]) * (1.0 + (_4082 * dot(_5029, vec3(0.2125999927520751953125, 0.715200006961822509765625, 0.072200000286102294921875))));
                            _4140 = _5032 + (_5029 * _4135);
                            _4143 = _5034 + _4135;
                        }
                    }
                    _5023 = _5024;
                    _5021 = _5022;
                }
                else
                {
                    highp vec3 _5016 = vec3(0.0);
                    highp float _5019 = 0.0;
                    _5019 = 0.0;
                    _5016 = vec3(0.0);
                    highp vec3 _5015 = vec3(0.0);
                    highp float _5018 = 0.0;
                    for (int _5009 = -2; _5009 <= 2; _5009++, _5019 = _5018, _5016 = _5015)
                    {
                        highp float _4162 = _4046 + (2.0 * float(_5009));
                        highp float _4167 = (_4162 + 0.5) - _1856.y;
                        highp float _4174 = exp(((-_4167) * _4167) * _4051);
                        _5018 = _5019;
                        _5015 = _5016;
                        highp vec3 _4206 = vec3(0.0);
                        highp float _4209 = 0.0;
                        for (int _5010 = 0; _5010 < 9; _5018 = _4209, _5015 = _4206, _5010++)
                        {
                            highp vec4 _4356 = texture(uBackgroundTexture, (vec2(_4040.x + float(_5010 - 4), _4162) + vec2(0.5)) * _753);
                            highp float _4358 = _4356.w;
                            highp vec3 _5012 = vec3(0.0);
                            if (_4358 > 0.001000000047497451305389404296875)
                            {
                                _5012 = _4356.xyz / vec3(_4358);
                            }
                            else
                            {
                                _5012 = _4356.xyz;
                            }
                            highp float _4201 = (_4174 * _3966[_5010]) * (1.0 + (_4082 * dot(_5012, vec3(0.2125999927520751953125, 0.715200006961822509765625, 0.072200000286102294921875))));
                            _4206 = _5015 + (_5012 * _4201);
                            _4209 = _5018 + _4201;
                        }
                    }
                    _5023 = _5019;
                    _5021 = _5016;
                }
                highp vec3 _4223 = _5021 / vec3(max(_5023, 9.9999997473787516355514526367188e-06));
                highp vec3 _5026 = vec3(0.0);
                if (uFrost.y > 0.0)
                {
                    _5026 = max(_4223, _4029 - vec3(uFrost.y));
                }
                else
                {
                    highp vec3 _5025 = vec3(0.0);
                    if (uFrost.y < 0.0)
                    {
                        _5025 = min(_4223, _4029 - vec3(uFrost.y));
                    }
                    else
                    {
                        _5025 = _4223;
                    }
                    _5026 = _5025;
                }
                _5035 = mix(_5026, _4029, vec3(clamp(uFrost.x, 0.0, 1.0)));
                break;
            } while(false);
            _5080 = vec4(mix(_5035, _5039.xyz, vec3(_4926)), step(0.001000000047497451305389404296875, _5039.w));
        }
        else
        {
            _5080 = _5039;
        }
        highp vec3 _4385 = vec3(0.0);
        highp vec3 _4387 = vec3(0.0);
        highp float _1905 = 1.0 - _4926;
        highp vec4 _5081 = vec4(0.0);
        do
        {
            _4385 = _5080.xyz;
            _4387 = uGlassColor.xyz;
            highp vec3 _4390 = vec3(uGlassColor.w * _1905);
            highp vec3 _4391 = mix(_4385, _4387, _4390);
            if (uBodyMode > 0.5)
            {
                _5081 = vec4(_4391, _5182);
                break;
            }
            _5081 = vec4(mix(_4391, mix(_4385, clamp(_4387 + vec3(dot(_4385, vec3(0.2125999927520751953125, 0.715200006961822509765625, 0.072200000286102294921875)) - dot(_4387, vec3(0.2125999927520751953125, 0.715200006961822509765625, 0.072200000286102294921875))), vec3(0.0), vec3(1.0)), _4390), vec3(clamp((max(max(uGlassColor.x, uGlassColor.y), uGlassColor.z) - min(min(uGlassColor.x, uGlassColor.y), uGlassColor.z)) * 8.0, 0.0, 1.0))), _5182);
            break;
        } while(false);
        highp float _1922 = dot(_4385, vec3(0.2125999927520751953125, 0.715200006961822509765625, 0.072200000286102294921875));
        highp float _1926 = mix(1.2000000476837158203125, 0.800000011920928955078125, _1922);
        highp vec3 _4474 = clamp(mix(vec3(dot(_5081.xyz, vec3(0.2125999927520751953125, 0.715200006961822509765625, 0.072200000286102294921875))), _5081.xyz, vec3(mix(uLightConfig.z * _1926, 1.0, _4926))), vec3(0.0), vec3(1.0));
        highp vec4 _4820 = vec4(0.0);
        _4820.x = _4474.x;
        _4820.y = _4474.y;
        _4820.z = _4474.z;
        bool _1950 = false;
        if (_818)
        {
            _1950 = uFrost.x <= 0.0;
        }
        else
        {
            _1950 = _818;
        }
        highp vec4 _5088 = vec4(0.0);
        if (_1950)
        {
            highp float _1956 = _772.y;
            highp float _1967 = (smoothstep(0.039999999105930328369140625, 0.1599999964237213134765625, _1956) * (1.0 - smoothstep(0.2199999988079071044921875, 0.519999980926513671875, _1956))) * smoothstep(1.5, 3.5, _909);
            highp vec4 _5087 = vec4(0.0);
            if (uGeometrySize.y < _913)
            {
                highp vec3 _1999 = clamp(_4820.xyz + vec3((((0.104999996721744537353515625 * (1.0 - (0.449999988079071044921875 * _1967))) * clamp(uRimConfig.y, 0.0, 1.0)) * (1.0 - clamp(_1922, 0.0, 1.0))) * _1905), vec3(0.0), vec3(1.0));
                highp vec4 _4828 = vec4(0.0);
                _4828.x = _1999.x;
                _4828.y = _1999.y;
                _4828.z = _1999.z;
                _5087 = _4828;
            }
            else
            {
                _5087 = _4820;
            }
            highp vec3 _2021 = max(_5087.xyz - vec3(((0.02500000037252902984619140625 * _1967) * clamp(_1922, 0.0, 1.0)) * _1905), vec3(0.0));
            highp vec4 _4834 = vec4(0.0);
            _4834.x = _2021.x;
            _4834.y = _2021.y;
            _4834.z = _2021.z;
            _5088 = _4834;
        }
        else
        {
            _5088 = _4820;
        }
        highp vec3 _2045 = mix(_5088.xyz, _4387, vec3((((uGlassColor.w * 0.119999997317790985107421875) * (_1926 - 1.0)) * (1.0 - uBodyMode)) * _1905));
        highp vec4 _4840 = vec4(0.0);
        _4840.x = _2045.x;
        _4840.y = _2045.y;
        _4840.z = _2045.z;
        highp vec3 _2074 = mix(_4840.xyz, vec3(1.0), vec3((clamp(uWhiten, 0.0, 1.0) * mix(1.0, smoothstep(0.4000000059604644775390625, 0.800000011920928955078125, dot(_4840.xyz, vec3(0.2125999927520751953125, 0.715200006961822509765625, 0.072200000286102294921875))), uWhitenGated)) * _1905));
        highp vec4 _4846 = vec4(0.0);
        _4846.x = _2074.x;
        _4846.y = _2074.y;
        _4846.z = _2074.z;
        highp vec4 _5094 = vec4(0.0);
        if (uBodyShade > 0.0)
        {
            highp float _2089 = dot(_4846.xyz, vec3(0.2125999927520751953125, 0.715200006961822509765625, 0.072200000286102294921875));
            highp vec3 _2098 = _4846.xyz * (1.0 - ((uBodyShade * _2089) * _2089));
            highp vec4 _4852 = vec4(0.0);
            _4852.x = _2098.x;
            _4852.y = _2098.y;
            _4852.z = _2098.z;
            _5094 = _4852;
        }
        else
        {
            _5094 = _4846;
        }
        highp float _2116 = clamp((40.0 * _901) / max(uOpticalProps.z, 1.0), 1.0, 4.0);
        bool _2123 = uOpticalProps.z < 0.00999999977648258209228515625;
        highp float _5090 = 0.0;
        if (_2123)
        {
            _5090 = 0.0;
        }
        else
        {
            _5090 = 1.0 - smoothstep(0.0, mix(0.800000011920928955078125, 0.5, 1.0 / _2116), _2737);
        }
        highp float _2136 = clamp(1.0 - _2737, 0.0, 1.0);
        highp float _5091 = 0.0;
        if (_2123)
        {
            _5091 = 0.0;
        }
        else
        {
            _5091 = sqrt(max(0.0, 1.0 - (_2136 * _2136)));
        }
        highp vec2 _2162 = _2726 / vec2(max(length(_2726), 9.9999997473787516355514526367188e-05));
        highp float _2167 = dot(_2162, uLightDirection);
        highp vec3 _2188 = _5094.xyz * max(0.0, 1.0 - ((sqrt(1.0 - _5091) * uEdgeConfig.w) * mix(1.39999997615814208984375, 0.60000002384185791015625, (_2167 * 0.5) + 0.5)));
        highp vec4 _4858 = vec4(0.0);
        _4858.x = _2188.x;
        _4858.y = _2188.y;
        _4858.z = _2188.z;
        bool _2196 = _5090 > 0.00999999977648258209228515625;
        bool _2204 = false;
        if (_2196)
        {
            _2204 = (uLightConfig.x > 0.0) || (uLightConfig.y > 0.0);
        }
        else
        {
            _2204 = _2196;
        }
        highp vec4 _5104 = vec4(0.0);
        if (_2204)
        {
            highp float _2231 = max(0.0, _2167) + (max(0.0, dot(_2162, -uLightDirection)) * 0.800000011920928955078125);
            highp float _2251 = ((((((_2231 * sqrt(_2231)) * uLightConfig.x) * 3.0) + (uLightConfig.y * 0.5)) * _5090) * _2116) * 0.800000011920928955078125;
            highp float _4496 = _1922 * 2.5;
            highp float _4502 = max(max(_5080.x, _5080.y), _5080.z) * 2.5;
            highp vec3 _2268 = mix(_4858.xyz, mix(vec3(1.0), (_4385 / vec3(max(_1922, 0.001000000047497451305389404296875))) * 1.0, vec3((_4496 / (1.0 + _4496)) * (_4502 / (1.0 + _4502)))), vec3(_2251 / (1.0 + _2251)));
            highp vec4 _4867 = vec4(0.0);
            _4867.x = _2268.x;
            _4867.y = _2268.y;
            _4867.z = _2268.z;
            _5104 = _4867;
        }
        else
        {
            _5104 = _4858;
        }
        highp float _2280 = max(uLightConfig.x, uRimConfig.y * 0.3499999940395355224609375);
        highp vec4 _5105 = vec4(0.0);
        if ((_2196 && (uTouchIntensity > 0.001000000047497451305389404296875)) && (_2280 > 0.001000000047497451305389404296875))
        {
            highp vec2 _2296 = _fragCoord - uTouchPosition;
            highp float _2299 = length(_2296);
            highp float _2316 = smoothstep(max(70.0 * max(1.0, uEdgeConfig.z * 3.0), uSize.y * 1.5), 0.0, _2299);
            highp vec4 _5106 = vec4(0.0);
            if ((_2316 > 0.001000000047497451305389404296875) && (_2299 > 1.0))
            {
                highp float _2342 = max(0.0, dot(_2162, _2296 / vec2(_2299)));
                highp float _2346 = _2342 * _2342;
                highp float _2361 = (((((_2346 * _2346) * _2346) * _2316) * uTouchIntensity) * _2280) * 2.5;
                highp float _4544 = _1922 * 2.5;
                highp float _4550 = max(max(_5080.x, _5080.y), _5080.z) * 2.5;
                highp vec3 _2380 = mix(_5104.xyz, mix(vec3(1.0), (_4385 / vec3(max(_1922, 0.001000000047497451305389404296875))) * 1.0, vec3((_4544 / (1.0 + _4544)) * (_4550 / (1.0 + _4550)))), vec3((_2361 / (1.0 + _2361)) * _5090));
                highp vec4 _4876 = vec4(0.0);
                _4876.x = _2380.x;
                _4876.y = _2380.y;
                _4876.z = _2380.z;
                _5106 = _4876;
            }
            else
            {
                _5106 = _5104;
            }
            _5105 = _5106;
        }
        else
        {
            _5105 = _5104;
        }
        highp float _2396 = 0.75 * _901;
        highp float _2421 = ((((1.0 - _800) * _5090) * 0.119999997317790985107421875) * uEdgeConfig.y) + (((1.0 - smoothstep(uEdgeConfig.x - _2396, uEdgeConfig.x + _2396, _888)) * step(0.001000000047497451305389404296875, uEdgeConfig.x)) * 0.449999988079071044921875);
        highp vec3 _2429 = clamp(_5105.xyz + vec3(_2421), vec3(0.0), vec3(1.0));
        highp vec4 _4882 = vec4(0.0);
        _4882.x = _2429.x;
        _4882.y = _2429.y;
        _4882.z = _2429.z;
        bool _2438 = uRimConfig.y > 0.001000000047497451305389404296875;
        bool _2446 = false;
        if (_2438)
        {
            _2446 = _888 < (30.0 * _901);
        }
        else
        {
            _2446 = _2438;
        }
        highp vec4 _5127 = vec4(0.0);
        if (_2446)
        {
            highp float _2455 = max(_2167, 0.0);
            highp float _2459 = max(-_2167, 0.0);
            highp float _2483 = ((((_1143 ? 0.839999973773956298828125 : 1.0) * _2455) * _2455) * _2455) + ((((_1143 ? 1.019999980926513671875 : 0.85000002384185791015625) * _2459) * _2459) * _2459);
            bool _2492 = false;
            if (_1143)
            {
                _2492 = abs(uLightDirection.x) > 0.20000000298023223876953125;
            }
            else
            {
                _2492 = _1143;
            }
            highp float _5111 = 0.0;
            if (_2492)
            {
                highp float _2497 = _2162.y;
                _5111 = max(_2483, (_2497 * _2497) * mix(0.680000007152557373046875, 0.519999980926513671875, step(0.5, _1922)));
            }
            else
            {
                _5111 = _2483;
            }
            highp float _2517 = max(0.0, _888 - (2.25 * _901)) / _901;
            highp vec3 _2573 = clamp(_4882.xyz + vec3(((((uRimConfig.y * (_1143 ? 1.32000005245208740234375 : 1.0)) * _5111) * pow(1.0 - clamp(dot(_4882.xyz, vec3(0.2125999927520751953125, 0.715200006961822509765625, 0.072200000286102294921875)), 0.0, 1.0), 0.300000011920928955078125)) * ((0.17499999701976776123046875 * exp(_2517 * (-0.666666686534881591796875))) + ((_1143 ? 0.054999999701976776123046875 : 0.0350000001490116119384765625) * exp(_2517 * (-0.125))))) * _1905), vec3(0.0), vec3(1.0));
            highp vec4 _4890 = vec4(0.0);
            _4890.x = _2573.x;
            _4890.y = _2573.y;
            _4890.z = _2573.z;
            _5127 = _4890;
        }
        else
        {
            _5127 = _4882;
        }
        highp vec4 _5139 = vec4(0.0);
        if (_4926 > 0.0)
        {
            highp float _2598 = smoothstep(0.3499999940395355224609375, 0.699999988079071044921875, _1922);
            highp float _5123 = 0.0;
            if (_1143)
            {
                _5123 = mix(uRimConfig.x, max(uRimConfig.x, uRimConfig.y * 1.14999997615814208984375) * 1.12000000476837158203125, _2598);
            }
            else
            {
                _5123 = uRimConfig.x;
            }
            highp float _5124 = 0.0;
            if (_1143)
            {
                _5124 = mix(uRimConfig.z * 0.3499999940395355224609375, max(uRimConfig.z, 0.680000007152557373046875), _2598);
            }
            else
            {
                _5124 = uRimConfig.z;
            }
            highp vec3 _2653 = max(_5127.xyz - vec3(((_5123 * 0.31400001049041748046875) * mix(_5124, 1.0, pow(max(1.0 - (_2167 * _2167), 0.0), 1.75))) * _4926), vec3(0.0));
            highp vec4 _4896 = vec4(0.0);
            _4896.x = _2653.x;
            _4896.y = _2653.y;
            _4896.z = _2653.z;
            _5139 = _4896;
        }
        else
        {
            _5139 = _5127;
        }
        highp vec4 _5140 = vec4(0.0);
        highp float _5141 = 0.0;
        if (uPlatformViewMode > 0.5)
        {
            highp float _2673 = clamp(_2421 * 3.0, 0.0, 1.0);
            highp vec3 _2689 = mix(_5139.xyz, vec3(1.0), vec3((_2673 * (1.0 - _5080.w)) * 0.85000002384185791015625));
            highp vec4 _4905 = vec4(0.0);
            _4905.x = _2689.x;
            _4905.y = _2689.y;
            _4905.z = _2689.z;
            _5141 = _779 * max(_5080.w, _2673);
            _5140 = _4905;
        }
        else
        {
            _5141 = _779;
            _5140 = _5139;
        }
        fragColor = vec4(_5140.xyz * _5141, _5141);
    }
}

