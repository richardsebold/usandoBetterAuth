import { betterAuth } from "better-auth";
import { prisma } from './prisma'
import { prismaAdapter } from "better-auth/adapters/prisma";


export const auth = betterAuth({
    database: prismaAdapter(prisma, {
        provider: "postgresql",
    }),
    emailAndPassword: {
        enabled: true,
    },
    socialProviders: {
        twitch: {
            clientId: process.env.TWITCH_CLIENT_ID as string, 
            clientSecret: process.env.TWITCH_CLIENT_SECRET as string, 
        },
    },
});