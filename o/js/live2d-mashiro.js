(async () => {
  try {
    const url = 'https://esm.sh/live2d-widget';
    const {default: {L2Dwidget}} = await import(url);
    L2Dwidget.init({
      "model":{
        "jsonPath":"https://unpkg.com/live2d-widget-model-mashiro-seifuku@1.0.1/assets/seifuku.model.json"
      },
      "display":{
        "width":420,
        "height":840,
      },
    });
  } catch (error) {
    console.error(error);
  }
})();