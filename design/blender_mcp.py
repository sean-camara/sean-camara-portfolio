# /// script
# requires-python = ">=3.11"
# dependencies = ["mcp==1.30.0"]
# ///
"""Run with uv run design/blender_mcp.py. Add --server for an MCP client."""
import asyncio
import os
from pathlib import Path
import subprocess
import sys

from mcp import ClientSession, StdioServerParameters
from mcp.client.stdio import stdio_client
from mcp.server.fastmcp import FastMCP

folder = Path(__file__).resolve().parent
server = FastMCP("Sean / Blender Studio")


@server.tool()
def export_portrait_frame() -> str:
    """Export only Camara.blend to output/portrait-frame.bin for review."""
    job = subprocess.run(
        [
            os.environ.get("BLENDER_BIN", "blender"),
            "--background", "--factory-startup", "--disable-autoexec",
            str(folder / "Camara.blend"), "--python-exit-code", "1",
            "--python", str(folder / "export_frame.py"),
        ],
        cwd=folder, stdin=subprocess.DEVNULL, stdout=subprocess.PIPE,
        stderr=subprocess.STDOUT, text=True, errors="replace", timeout=120,
        creationflags=getattr(subprocess, "CREATE_NO_WINDOW", 0),
    )
    if job.returncode:
        raise RuntimeError(job.stdout[-1500:])
    return job.stdout.strip()


async def export_once():
    params = StdioServerParameters(
        command=sys.executable, args=[str(Path(__file__).resolve()), "--server"],
        env={"BLENDER_BIN": os.environ.get("BLENDER_BIN", "blender")},
    )
    async with stdio_client(params) as streams:
        async with ClientSession(*streams) as session:
            hello = await session.initialize()
            print(hello.serverInfo.name, hello.protocolVersion)
            result = await session.call_tool("export_portrait_frame", {})
            print(result.content[0].text)
            return 1 if result.isError else 0


if __name__ == "__main__":
    if "--server" in sys.argv:
        server.run(transport="stdio")
    else:
        sys.exit(asyncio.run(export_once()))
