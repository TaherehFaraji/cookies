const CookieUtil = {
    set(name, value, options = {}) {
        // options: { expires, path, domain, httpOnly, secure, sameSite }
        let cookieString = encodeURIComponent(name) + "=" + encodeURIComponent(value);

        if (options.expires) {
            // options.expires can be a Date object or number of days
            if (typeof options.expires === "number") {
                const d = new Date();
                d.setTime(d.getTime() + options.expires * 24 * 60 * 60 * 1000);
                options.expires = d;
            }
            cookieString += "; expires=" + options.expires.toUTCString();
        }

        if (options.path) {
            cookieString += "; path=" + options.path;
        } else {
            cookieString += "; path=/"; // sensible default
        }

        if (options.domain) {
            cookieString += "; domain=" + options.domain;
        }
        if (options.httpOnly) {
            cookieString += "; HttpOnly";
        }
        if (options.secure) {
            cookieString += "; secure";
        }
        if (options.sameSite) {
            cookieString += "; samesite=" + options.sameSite;//strics , lax , none
        }

        document.cookie = cookieString;
    },

    get(name) {
        const nameEQ = encodeURIComponent(name) + "=";
        const cookies = document.cookie.split(";");

        for (let cookie of cookies) {
            let trimmedCookie = cookie.trim();

            if (trimmedCookie.indexOf(nameEQ) === 0) {
                return decodeURIComponent(trimmedCookie.substring(nameEQ.length));
            }
        }
        return null;
    },


    delete(name, path = "/", domain) {
        this.set(name, "", { expires: new Date(0), path, domain });
    }
};

CookieUtil.set("username", "Tahereh Faraji", { expires: 7, httpOnly: true, secure: true, sameSite: "lax" });
console.log(CookieUtil.get("username"));
CookieUtil.delete("user");
console.log(CookieUtil.get("user")); // null
