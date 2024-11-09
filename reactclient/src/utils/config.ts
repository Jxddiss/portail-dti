// custom settings that work with our ouwn OAuth server
const authSettings = {
    authority: 'https://localhost:7000',
    client_id: 'client-react',
    // client_secret: '901564A5-E7FE-42CB-B10D-61EF6A8F3654',
    redirect_uri: 'http://localhost:3000/oauth/callback/',
    silent_redirect_uri: 'http://localhost:3000/oauth/callback/',
    post_logout_redirect_uri: 'http://localhost:3000/',
    response_type: 'code',
    // this is for getting user.profile data, when open id connect is implemented
    //scope: 'api1 openid profile'
    // this is just for OAuth2 flow
    scope: 'openid email offline_access profile'
};

export const authConfig = {
    settings: authSettings,
    flow: 'custom'
};