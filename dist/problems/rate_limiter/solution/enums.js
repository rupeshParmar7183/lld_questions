"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RateLimiterType = exports.UserTier = void 0;
var UserTier;
(function (UserTier) {
    UserTier[UserTier["FREE"] = 0] = "FREE";
    UserTier[UserTier["PREMIUM"] = 1] = "PREMIUM";
})(UserTier || (exports.UserTier = UserTier = {}));
var RateLimiterType;
(function (RateLimiterType) {
    RateLimiterType["TOKEN_BUCKET"] = "TOKEN_BUCKET";
    RateLimiterType["FIXED_WINDOW"] = "FIXED_WINDOW";
    RateLimiterType["SLIDING_WINDOW"] = "SLIDING_WINDOW";
    RateLimiterType["Leaky_BUCKET"] = "LEAKY_BUCKET";
})(RateLimiterType || (exports.RateLimiterType = RateLimiterType = {}));
