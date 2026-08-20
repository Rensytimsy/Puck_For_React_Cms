import { RequestHeaders } from "next/dist/client/components/router-reducer/fetch-server-response"
import { ReadonlyRequestCookies } from "next/dist/server/web/spec-extension/adapters/request-cookies"
import { headers, cookies } from "next/headers"

type userIsAuth = {
    message: string,
    user: {
        username: string,
        email: string,
        super_user: boolean,
        avatar: string
    }
}

type ApiRequest = {
    url: string,
}


const getCookies = async (): Promise<string | any | string> => {
    const cookie = await cookies();
    const signedInCookie = cookie.get("access_cookie");
    return signedInCookie;
}


export const apiAuth = async <TResponse = unknown>(
    url: string,
    options: RequestInit,
    authBearerToken: string
) => {
    const res = await fetch(
        `${url}`,
        {
            ...options,
            headers: {
                "Authorization": `Bearer ${authBearerToken}`,
                "Content-Type": "application/json"
            },
            ...options?.headers
        }
    );

    if (res.status === 401) {
        return {
            message: "unauthorized",
            user: null,
        };
    }

    if (!res.ok) {
        throw new Error(`${res.status} ${res.statusText}`)
    }

    return res.json() as Promise<TResponse>

}


export const getLoggedInUser = async () => {
    const singed_cookie = await getCookies();
    // const authcookie = singed_cookie?.value;
    const userDataResponse = await apiAuth(`${process.env.NEXT_PUBLIC_BACKEND_URL}/users/get-user/`, { method: "GET" }, singed_cookie?.value);
    return userDataResponse as Promise<userIsAuth>;
}


// export const UserIsAuthenticated = async (): Promise<userIsAuth> => {
//     return {
//         message: "Hello world",
//         user: {
//             username: "tim",
//             super_user: false,
//             avatar: "https://noimage.png",
//             email: "tim@testexample.com"
//         }
//     }
// }