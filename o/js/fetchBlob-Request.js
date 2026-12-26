const myHeaders = new Headers();

const myRequest = new Request('https://lf3-beecdn.bytetos.com/obj/ies-fe-bee-upload/bee_prod/biz_950/tos_5a0f648cd521d08ad8e5c78d933326ed.png', {
  method: "GET",
  headers: myHeaders,
  mode: "cors",
  cache: "default",
});

fetch(myRequest)
  .then((response) => {
    if (!response.ok) {
      throw new Error('Network response was not OK');
    }
    return response.blob();
  })
  .then((myBlob) => {
    const img = new Image();
    img.src = URL.createObjectURL(myBlob);
    document.body.appendChild(img);
  }).catch((error) => {
    console.error('There has been a problem with your fetch operation:', error);
  });