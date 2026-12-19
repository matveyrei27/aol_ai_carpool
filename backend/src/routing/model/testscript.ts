import graphData from '../../../data/city_graph.json'
import { RoadGraph } from '../routing.types';

const graph = graphData as RoadGraph

for (const node of graph.nodes) {
    console.log(node);
}