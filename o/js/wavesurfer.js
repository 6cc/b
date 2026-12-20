(async () => {
  try {
    // 确保 DOM 已准备好
    await new Promise(resolve => {
      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', resolve);
      } else {
        resolve();
      }
    });

    const container = document.createElement('div');
    container.id = 'waveform';
    document.body.appendChild(container);

    const {default: WaveSurfer} = await import(
      'https://cdn.jsdelivr.net/npm/wavesurfer.js@8.0.0-beta.4/dist/wavesurfer.esm.js'
    );
    
    const wavesurfer = WaveSurfer.create({
      container: '#waveform',
      waveColor: '#4F4A85',
      progressColor: '#383351',
      url: 'https://res.wx.qq.com/voice/getvoice?mediaid=MzI3NjYzODY0Nl8yMjQ3NDg1NTIz',
    });

    wavesurfer.on('interaction', () => wavesurfer.play());
  } catch (error) {
    console.error(error);
  }
})();
