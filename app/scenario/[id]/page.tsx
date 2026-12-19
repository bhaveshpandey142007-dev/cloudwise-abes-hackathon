import ScenarioView from "@/components/ScenarioView";
export default async function ScenarioPage({params}:{params:Promise<{id:string}>}) { const {id}=await params; return <ScenarioView id={id}/>; }
