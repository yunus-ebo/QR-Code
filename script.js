let qrInput = document.getElementById('qrInput');
let qrImage = document.getElementById('qrImage');
let qrCode = document.getElementById('qrCode');



function generateQR(){
    if(qrInput.value.length > 0 && isNaN(qrInput.value)){
        qrImage.src = ' https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=' + qrInput.value;
        qrCode.classList.add('qrCodeShow');
    }else{
        qrInput.classList.add('inputShake');
        setTimeout(()=>{
            qrInput.classList.remove('inputShake');
        },1000);
    };
  
};