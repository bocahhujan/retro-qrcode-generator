import { useState } from 'react'
import './App.css'
import QRCode from "qrcode";
import { TextArea , Card , Button , Popup , Input } from 'pixel-retroui'
import 'animate.css/animate.min.css';


function App() {
  const [text, setText] = useState('');
  const [size, setSize] = useState(200);
  const [urlImg , setUrlimg] = useState('');
  const [name , setName] = useState('');
  const [popupClass , setPopupClass] = useState('animate__zoomIn')
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const openPopup = () => {
    setPopupClass('animate__zoomIn');
    setIsPopupOpen(true);
  };

  const closePopup = () => {
    setPopupClass('animate__zoomOut');
    setIsPopupOpen(false);
  };


  const handleDownload = async () => {
    try {
      const canvas = document.createElement('canvas');
      await QRCode.toCanvas(canvas, text, { width: size , margin:  0.5 });
      const link = document.createElement('a');
      link.href = canvas.toDataURL();
      link.download = name+'.png';
      link.click();
    } catch (error) {
      console.error(error);
    }
  };

  const handelGenerateQrcode = async (textqrc : any) => {
    setText(textqrc);
    if(textqrc.length > 4 ){
      
      QRCode.toDataURL(
        textqrc,
        { width: size, margin: 0.5 },
        function(error: Error | null | undefined, url: string) {
          if (!error && url) {
            setUrlimg(url);
          }
        }
      );
    }
   
  }





  return (
    <>
    <div className='w-full max-w-screen-xl mx-auto md:px-4 sm:max-w-screen-sm md:max-w-screen-md lg:max-w-screen-lg xl:max-w-screen-xl 2xl:max-w-screen-2xl'>
      <div className='animate__animated animate__bounceIn'>
      <p className='text-2xl font-bold text-center mb-1'>RETRO</p>
      <p className='text-4xl font-bold text-center mb-1'>QR CODE</p>
      <p className='text-2xl font-bold text-center mb-7'>Generator</p>
      </div>
        <div className="mt-8">
              <div className="flex flex-col md:flex-row gap-4">
                  <div className="flex-1 animate__animated animate__bounceInLeft">
                    <Card className="p-4 h-full"
                        bg="#fefcd0"
                        textColor="black"
                        borderColor="black"
                        shadowColor="#c381b5" >



                        {/* <div className="text-sm font-medium text-center text-gray-500 border-b border-gray-200 dark:text-gray-400 dark:border-gray-700">
                            <ul className="flex flex-wrap -mb-px">
                                <li className="me-2">
                                    <a href="#" className="inline-block p-4 border-b-2 border-transparent rounded-t-lg hover:text-gray-600 hover:border-gray-300 dark:hover:text-gray-300">Profile</a>
                                </li>
                                <li className="me-2">
                                    <a href="#" className="inline-block p-4 text-blue-600 border-b-2 border-blue-600 rounded-t-lg active dark:text-blue-500 dark:border-blue-500" aria-current="page">Dashboard</a>
                                </li>
                                <li className="me-2">
                                    <a href="#" className="inline-block p-4 border-b-2 border-transparent rounded-t-lg hover:text-gray-600 hover:border-gray-300 dark:hover:text-gray-300">Settings</a>
                                </li>
                                <li className="me-2">
                                    <a href="#" className="inline-block p-4 border-b-2 border-transparent rounded-t-lg hover:text-gray-600 hover:border-gray-300 dark:hover:text-gray-300">Contacts</a>
                                </li>
                                <li>
                                    <a className="inline-block p-4 text-gray-400 rounded-t-lg cursor-not-allowed dark:text-gray-500">Disabled</a>
                                </li>
                            </ul>
                        </div> */}
                        <div className="mb-4">

                          <label className="block text-left text-sm font-semibold text-gray-800 mb-1">
                            QR Code Input
                          </label>
                          <p className="text-left text-sm text-gray-500 mb-2">
                            Input your text, URL, or JSON data below to ge nerate a QR Code.
                            This QR Code generator allows you to easily transform various types of data
                            into a scannable format, making it convenient for sharing information across
                            devices and platforms.
                          </p>
                        </div>
                        <hr className='mb-5' />
                        <TextArea
                          placeholder="Input your text, URL, or JSON data"
                          value={text}
                          rows={4}
                          onChange={(e) => handelGenerateQrcode(e.target.value)}
                          className='w-full mt-2'
                          style={{ padding: "10px", fontSize: "16px" }}
                        />

                    </Card>
                  </div>

                  <div className="flex-1 animate__animated animate__bounceInRight">
                    <Card className="p-4 w-full"
                    bg="#fefcd0"
                    textColor="black"
                    borderColor="black"
                    shadowColor="#c381b5" >

                            {
                              urlImg ? (
                              
                                <img
                                  src={urlImg}
                                  alt="QR Code"
                                  className="md:w-1/2 sm:w-[90%] mx-auto" 
                                />
                                
                              ) : (
                                <img
                                  src="/assets/img/qrcode.png"
                                  alt="QR Code"
                                  className="md:w-1/2 sm:w-[90%] mx-auto max-w-[80%]"
                                />
                              )
                            }


                      <div style={{ marginTop: "20px" }}>
                        
                          <Button
                            onClick={openPopup}
                            style={{
                              padding: "10px 20px",
                              fontSize: "16px",
                              cursor: "pointer",
                              marginTop: "10px"
                            }}
                            className='max-w-[80%] mx-auto'
                          >
                            Download QR Code
                          </Button>
                        
                      </div>
                    </Card>
                  </div>
              </div>
        </div>

        <Popup
          isOpen={isPopupOpen}
          onClose={closePopup}
          bg="#fefcd0"
          baseBg="#c381b5"
          textColor="black"
          borderColor="black"
          className={`animate__animated ${popupClass}`}
        >

            <h2 style={{ fontSize: "24px", fontWeight: "bold", textAlign: "center" }}>Download QR Code</h2>
            <div style={{ marginTop: "20px" }}>
              <label className='block text-sm/6 font-medium text-gray-900'>Enter QR Code File Name:</label>
              <div className="mt-2">

                <Input
                  bg="#ffffff"
                  textColor="black"
                  borderColor="black"
                  placeholder="Enter File Name..."
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
            </div>
            <div style={{ marginTop: "20px" }}>
            
              <label className='text-sm/6 font-medium text-gray-900'>QR Code Size:</label>
              <select value={size} onChange={(e) => setSize(Number(e.target.value))} style={{ marginLeft: "10px", padding: "5px" }}>
                    <option value={150}>150px</option>
                    <option value={500}>500px</option>
                    <option value={800}>400px</option>
                    <option value={1000}>1000px</option>
              </select>
            
            </div>

            

            <div style={{ marginTop: "20px" }}>
              {urlImg && (
                <Button
                  onClick={handleDownload}
                  style={{
                    padding: "10px 20px",
                    fontSize: "16px",
                    cursor: "pointer",
                    marginTop: "10px"
                  }}
                >
                  Download
                </Button>
              )}
            </div>
        </Popup>
    </div>
    </>
  )
}

export default App
