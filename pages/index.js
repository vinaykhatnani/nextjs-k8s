export default function Home() {
  return (
    <main
      style={{
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100vh',
        justifyContent: 'center',
        alignItems: 'center',
        fontFamily: 'Arial, sans-serif',
        backgroundColor: '#f4f6f8'
      }}
    >
      <h1>🚀 Next.js on Kubernetes</h1>
      <p>DevOps Internship Assessment Project</p>
      <p>Deployed using Docker, GitHub Actions & Minikube</p>
    </main>
  );
}
