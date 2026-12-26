const sweetalert2 = {
  css: 'https://cdnjs.cloudflare.com/ajax/libs/sweetalert2/11.26.29/sweetalert2.min.css',
  js: 'https://cdnjs.cloudflare.com/ajax/libs/sweetalert2/11.26.29/sweetalert2.esm.min.js',
};

const immedInvok = async () => {
  try {
    const { default: sweetalert2_css, } = await import(sweetalert2.css, {
      with: { type: "css" },
    });
    document.adoptedStyleSheets.push(sweetalert2_css);
    const { default: Swal, } = await import(sweetalert2.js);
    Swal.fire({
      title: "Good job!",
      text: "You clicked the button!",
      icon: "success"
    });
  } catch (error) {
    console.error(error);
  }
};

const iife = immedInvok();