const parseArgs = () => {
  const rssArgs = process.argv.slice(2)
  const result = rssArgs
        .map((arg, i) => arg.startsWith('--') ? `${arg.slice(2)} is ${rssArgs[i + 1]}` : null)
        .filter(Boolean)
        .join(', ');
 
 console.log(result);
};

parseArgs();
