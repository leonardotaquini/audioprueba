'use client'
export default function Home() {

  const handlePlaySound = () => {
    const audio = new Audio('/failsound.mp3');
    audio.play();
  };

  return (
<>
   <h1>Welcome to the Audio Player</h1>
    <button style={
      {
        padding:"2em",
        border:"1px solid blue",
        borderRadius:"10%"

      }
    } onClick={handlePlaySound}>Play Sound</button>
</>
  );
}
