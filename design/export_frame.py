"""Blender-only export for the WebGL buffer layout in goldFrame.ts."""
import struct
from pathlib import Path

import bpy

output = Path(__file__).resolve().parents[1] / "output" / "portrait-frame.bin"
vertices = bytearray()
triangles = bytearray()
graph = bpy.context.evaluated_depsgraph_get()

for obj in bpy.context.scene.objects:
    if obj.type != "MESH" or "motion_group" not in obj:
        continue
    evaluated = obj.evaluated_get(graph)
    mesh = evaluated.to_mesh()
    mesh.transform(evaluated.matrix_world)
    mesh.calc_loop_triangles()
    base = len(vertices) // 10
    if base + len(mesh.vertices) > 65536:
        raise ValueError("The frame exceeds the 16-bit index limit.")
    for vertex in mesh.vertices:
        if max(map(abs, vertex.co)) > 1:
            raise ValueError(f"{obj.name} extends past the unit volume.")
        vertices.extend(struct.pack(
            "<3h3bB",
            *(round(v * 32767) for v in vertex.co),
            *(round(n * 127) for n in vertex.normal),
            obj["motion_group"],
        ))
    for face in mesh.loop_triangles:
        triangles.extend(struct.pack("<3H", *(base + i for i in face.vertices)))
    evaluated.to_mesh_clear()

if not triangles:
    raise ValueError("No frame geometry in the active scene.")
output.parent.mkdir(exist_ok=True)
output.write_bytes(struct.pack("<I", len(vertices) // 10) + vertices + triangles)
print(f"{len(vertices) // 10} vertices, {len(triangles) // 6} triangles")
