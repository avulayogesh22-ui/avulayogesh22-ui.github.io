import Portfolio from "./Portfolio";
import Project from "./Project";
import Resume from "./Resume";
export function App({path}:{path:string}){
 if(path==="/resume/")return <Resume/>;
 if(path.startsWith("/projects/"))return <Project id={path.split("/")[2]}/>;
 return <Portfolio/>
}
