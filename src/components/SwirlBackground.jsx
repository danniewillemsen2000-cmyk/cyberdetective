export default function SwirlBackground() {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
      <div
        className="blob1 absolute rounded-full"
        style={{
          width: '60vw',
          height: '60vw',
          top: '10%',
          left: '-10%',
          background: 'rgba(0,100,150,0.15)',
          filter: 'blur(80px)',
        }}
      />
      <div
        className="blob2 absolute rounded-full"
        style={{
          width: '80vw',
          height: '50vw',
          top: '40%',
          right: '-20%',
          background: 'rgba(0,50,80,0.12)',
          filter: 'blur(80px)',
        }}
      />
      <div
        className="blob3 absolute rounded-full"
        style={{
          width: '40vw',
          height: '40vw',
          bottom: '5%',
          left: '30%',
          background: 'rgba(30,0,60,0.08)',
          filter: 'blur(80px)',
        }}
      />
    </div>
  )
}
