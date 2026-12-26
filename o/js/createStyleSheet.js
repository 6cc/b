const createStyleSheet = (url) => {
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = url;
  document.head.appendChild(link);
  return link;
};

export { createStyleSheet as default };
// 这等同于：export default myFunction;