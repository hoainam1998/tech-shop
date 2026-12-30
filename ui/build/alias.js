const { getResolvePath, pathJoin } = require('./utils');

module.exports = (source) => {
  const src = getResolvePath('..', 'apps', source, 'src');
  return {
    '@api': pathJoin(src, 'api'),
    '@hooks': pathJoin(src, 'hooks'),
    '@store': pathJoin(src, 'store'),
    '@router': pathJoin(src, 'router'),
    '@components': pathJoin(src, 'components'),
    '@services': pathJoin(src, 'services'),
    '@views': pathJoin(src, 'views'),
    '@layout': pathJoin(src, 'layout'),
    '@utils': pathJoin(src, 'utils', 'index'),
    '@interfaces': pathJoin(src, 'interfaces'),
    '@enums': pathJoin(src, 'enums'),
    '@constants': pathJoin(src, 'constants'),
    '@contexts': pathJoin(src, 'contexts', 'index'),
  };
};
