const sweetalert2 = {
  css: 'https://cdnjs.cloudflare.com/ajax/libs/sweetalert2/11.26.29/sweetalert2.min.css',
  js: 'https://cdnjs.cloudflare.com/ajax/libs/sweetalert2/11.26.29/sweetalert2.esm.min.js',
};

const swalFire = (obj) => {
  try {
    const style = import(sweetalert2.css, {
      with: { type: 'css' },
    }).then(({ default: sweetalert2_css, }) => {
      if (sweetalert2_css && document.adoptedStyleSheets) {
        document.adoptedStyleSheets.push(sweetalert2_css);
      } else {
        const module = import('./createStyleSheet.js').then(() => {
          const link = createStyleSheet(sweetalert2.css);
        });
      }
    });
    
    const lib = import(sweetalert2.js).then(({ default: Swal, }) => {
      Swal.fire(obj);
    });
  } catch (error) {
    console.error(error);
  }
};

export { swalFire as default };
// export default myFunction;