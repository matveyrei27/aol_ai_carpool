# IMPORT
import osmnx as ox
import networkx as nx
import json

# Tell OSMnx to keep these tags
ox.settings.useful_tags_way = list(set(
    ox.settings.useful_tags_way + [
        "access",
        "motor_vehicle",
        "motorcar",
        "maxspeed"
    ]
))

# Get data from osm file
G = ox.graph.graph_from_xml(
    "map.osm",
    simplify=True,
    retain_all=True
)

ox.plot_graph(G)

# print nodes and edges
print("Nodes:", len(G.nodes))
print("Edges:", len(G.edges))

excluded_highways = {
    "footway",
    "cycleway",
    "pedestrian",
    "steps",
    "path",
    "bridleway",
    "corridor",
    "elevator"
}

def first_value(value):
    if isinstance(value, list):
        return value[0] if value else None
    return value

edges_to_remove = []

for u, v, key, data in G.edges(keys=True, data=True):

    highway = first_value(data.get("highway"))

    access = first_value(data.get("access"))
    motor_vehicle = first_value(data.get("motor_vehicle"))
    motorcar = first_value(data.get("motorcar"))

    # Exclude non-driving road types
    if highway in excluded_highways:
        edges_to_remove.append((u, v, key))
        continue

    # Exclude explicitly prohibited vehicle access
    if access in {"no", "private"}:
        edges_to_remove.append((u, v, key))
        continue

    if motor_vehicle in {"no", "private"}:
        edges_to_remove.append((u, v, key))
        continue

    if motorcar in {"no", "private"}:
        edges_to_remove.append((u, v, key))
        continue

G.remove_edges_from(edges_to_remove)

# Remove isolated nodes
G.remove_nodes_from(list(nx.isolates(G)))

print("Filtered nodes:", len(G.nodes))
print("Filtered edges:", len(G.edges))


speed_by_highway = {
    "motorway": 60,
    "trunk": 50,
    "primary": 40,
    "secondary": 35,
    "tertiary": 30,
    "residential": 25,
    "unclassified": 25,
    "service": 15,
    "living_street": 10
}

nodes = []
edges = []

# Export nodes
for node_id, data in G.nodes(data=True):

    nodes.append({
        "id": str(node_id),
        "latitude": data["y"],
        "longitude": data["x"]
    })


# Export directed edges
for u, v, key, data in G.edges(keys=True, data=True):

    distance = float(data["length"])

    highway = first_value(data.get("highway"))

    speed_kph = speed_by_highway.get(
        highway, 20
    )

    # Convert km/h to m/s
    speed_mps = speed_kph / 3.6

    travel_time = distance / speed_mps

    # Get road geometry
    if "geometry" in data:
        geometry = [
            [lon, lat]
            for lon, lat in data["geometry"].coords
        ]
    else:
        geometry = [
            [G.nodes[u]["x"], G.nodes[u]["y"]],
            [G.nodes[v]["x"], G.nodes[v]["y"]]
        ]

    edges.append({
        "id": f"{u}_{v}_{key}",
        "from": str(u),
        "to": str(v),
        "distance": distance,
        "travelTime": travel_time,
        "geometry": geometry
    })


# Save graph
graph_data = {
    "nodes": nodes,
    "edges": edges
}

with open("../data/city_graph.json", "w") as file:
    json.dump(graph_data, file, indent=2)

print("Graph exported!")
