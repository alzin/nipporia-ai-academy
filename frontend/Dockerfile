FROM node:20-alpine AS build

WORKDIR /app

COPY package.json package-lock.json* ./

RUN npm ci --quiet --no-fund --no-audit

COPY . .

ARG REACT_APP_API_URL
ARG REACT_APP_STRIPE_PUBLIC_KEY
ARG REACT_APP_GTM_ID

RUN echo "=== Build Args Debug ===" && \
    echo "REACT_APP_API_URL=${REACT_APP_API_URL}" && \
    echo "REACT_APP_STRIPE_PUBLIC_KEY set: $([ -n "${REACT_APP_STRIPE_PUBLIC_KEY}" ] && echo 'YES' || echo 'NO')" && \
    echo "REACT_APP_GTM_ID=${REACT_APP_GTM_ID}" && \
    echo "========================"

ENV CI=false
ENV NODE_ENV=production
ENV REACT_APP_API_URL=$REACT_APP_API_URL
ENV REACT_APP_STRIPE_PUBLIC_KEY=$REACT_APP_STRIPE_PUBLIC_KEY
ENV REACT_APP_GTM_ID=$REACT_APP_GTM_ID
RUN npm run build

FROM nginx:stable-alpine

COPY nginx.conf /etc/nginx/conf.d/default.conf

COPY --from=build /app/build /usr/share/nginx/html

EXPOSE 8080

CMD ["nginx", "-g", "daemon off;"]
