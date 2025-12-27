export class JwtUtil {

    static isTokenValid(token: string | null): boolean {
        if (!token) {
            return false;
        }

        try {
            const payload = this.decodePayload(token);

            if (!payload?.exp) {
                return false;
            }

            const now = Math.floor(Date.now() / 1000);

            return payload.exp > now;
        } catch {
            return false;
        }
    }

    static isTokenExpired(token: string | null): boolean {
        if (!token) {
            return true;
        }

        try {
            const payload = this.decodePayload(token);
            const now = Math.floor(Date.now() / 1000);

            return payload.exp <= now;
        } catch {
            return true;
        }
    }

    static getUsername(token: string): string | null {
        try {
            const payload = this.decodePayload(token);
            return payload.sub ?? null;
        } catch {
            return null;
        }
    }

    private static decodePayload(token: string): any {
        const payload = token.split('.')[1];
        const decoded = atob(payload.replace(/-/g, '+').replace(/-/g, '/'));

        return JSON.parse(decoded);
    }

}