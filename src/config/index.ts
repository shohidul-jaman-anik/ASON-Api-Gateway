import dotenv from 'dotenv';
import path from 'path';
import { z } from 'zod';

dotenv.config({ path: path.join(process.cwd(), '.env') });

const envVarsZodSchema = z.object({
  NODE_ENV: z.string(),
  PORT: z
    .string()
    .default('3030')
    .refine((val) => Number(val)),
  JWT_SECRET: z.string(),
  REDIS_URL: z.string().url({ message: 'REDIS_URL must be a valid URL' }),
  AI_AGENT_SERVICE_URL: z.string().url({ message: 'AUTH_SERVICE_URL must be a valid URL' }),
  CORE_SERVICE_URL: z.string(),
  STRIPE_SECRET_KEY: z.string(),
  STRIPE_WEBHOOK_SECRET: z.string(),
  GROQ_API_KEY: z.string(),
  TAVILY_API_KEY: z.string(),
  SERPER_API_KEY: z.string(),
  TOGETHER_API_KEY: z.string(),
  GEMINI_API_KEY: z.string(),
  DEEPSEEK_API_KEY: z.string(),
  OPENAI_API_KEY: z.string(),
  GOOGLE_CLIENT_ID: z.string(),
  GOOGLE_CLIENT_SECRET: z.string(),
  FACEBOOK_APP_ID: z.string(),
  FACEBOOK_APP_SECRET: z.string(),
  GITHUB_CLIENT_ID: z.string(),
  GITHUB_CLIENT_SECRET: z.string(),
  TWITTER_CONSUMER_KEY: z.string(),
  TWITTER_CONSUMER_SECRET: z.string(),
  DISCORD_CLIENT_ID: z.string(),
  DISCORD_CLIENT_SECRET: z.string(),
  SLACK_CLIENT_ID: z.string(),
  SLACK_CLIENT_SECRET: z.string(),
  APPLE_CLIENT_ID: z.string(),
  APPLE_TEAM_ID: z.string(),
  APPLE_KEY_ID: z.string(),
  APPLE_PRIVATE_KEY: z.string()
});

const envVars = envVarsZodSchema.parse(process.env);

export default {
  env: envVars.NODE_ENV,
  port: envVars.PORT,
  jwt: {
    secret: envVars.JWT_SECRET
  },
  redis: {
    url: envVars.REDIS_URL
  },
  oAuth: {
    googleClientId: envVars.GOOGLE_CLIENT_ID,
    googleClientSecret: envVars.GOOGLE_CLIENT_SECRET,
    facebookClientId: envVars.FACEBOOK_APP_ID,
    facebookClientSecret: envVars.FACEBOOK_APP_SECRET,
    githubClientId: envVars.GITHUB_CLIENT_ID,
    githubClientSecret: envVars.GITHUB_CLIENT_SECRET,
    twitterClientId: envVars.TWITTER_CONSUMER_KEY,
    twitterClientSecret: envVars.TWITTER_CONSUMER_SECRET,
    discordClientId: envVars.DISCORD_CLIENT_ID,
    discordClientSecret: envVars.DISCORD_CLIENT_SECRET,
    slackClientId: envVars.SLACK_CLIENT_ID,
    slackClientSecret: envVars.SLACK_CLIENT_SECRET,
    appleClientId: envVars.APPLE_CLIENT_ID,
    appleTeamId: envVars.APPLE_TEAM_ID,
    appleKeyId: envVars.APPLE_KEY_ID,
    applePrivateKey: envVars.APPLE_PRIVATE_KEY
  },
  aiAgentServiceUrl: envVars.AI_AGENT_SERVICE_URL,
  coreServiceUrl: envVars.CORE_SERVICE_URL,
  groqApiKey: envVars.GROQ_API_KEY,
  tavilyApiKey: envVars.TAVILY_API_KEY,
  serperApiKey: envVars.SERPER_API_KEY,
  togetherApiKey: envVars.TOGETHER_API_KEY,
  geminiApiKey: envVars.GEMINI_API_KEY,
  ApiKey: envVars.DEEPSEEK_API_KEY,
  openAiApiKey: envVars.OPENAI_API_KEY,
  stripeApiKey: envVars.STRIPE_SECRET_KEY,
  stripeWebhookApiKey: envVars.STRIPE_WEBHOOK_SECRET
};
