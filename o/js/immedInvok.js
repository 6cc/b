const module = import('./swalFire.js').then((value) => {
  const { default: swalFire, } = value;
  const obj = {
    html: `
      You can use <b>bold text</b>,
      <a href="#" autofocus>links</a>,
      and other HTML tags
    `,
  };
  const immedInvok = swalFire(obj);
});