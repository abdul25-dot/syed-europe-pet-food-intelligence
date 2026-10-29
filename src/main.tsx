import React from 'react';
import {createRoot} from 'react-dom/client';
import App from './App';
import './styles.css';
class ErrorBoundary extends React.Component<{children:React.ReactNode},{error:any}>{state={error:null};static getDerivedStateFromError(error:any){return {error}}render(){return this.state.error?<div style={{padding:40,fontFamily:'Arial'}}><h1>Unable to display this view</h1><p>The data remains available in the downloadable registries.</p><button onClick={()=>location.reload()}>Reload application</button><pre>{String(this.state.error)}</pre></div>:this.props.children}}
createRoot(document.getElementById('root')!).render(<ErrorBoundary><App/></ErrorBoundary>);
