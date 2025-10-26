const parseEnv = () => {
  const rssEnvs = Object.keys(process.env)
        .filter(key => key.startsWith('RSS_'))
        .map(key => `${key}=${process.env[key]}`)
        .reverse()
        .join('; ');
    
    console.log(rssEnvs);
};

parseEnv();
