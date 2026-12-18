
#!/usr/bin/env bash
set -euo pipefail

python3 - <<'PY'
from pathlib import Path
from urllib.request import Request, urlopen

pasta = Path("public/destinos")
pasta.mkdir(parents=True, exist_ok=True)

imagens = {
    "rio.webp": "photo-1700677866571-43199bcbc593",
    "paris.webp": "photo-1502602898657-3e91760cbb34",
    "kyoto.webp": "photo-1754672519474-b63317b52ccd",
    "roma.webp": "photo-1552832230-c0197dd311b5",
}

for nome, foto in imagens.items():
    url = (
        f"https://images.unsplash.com/{foto}"
        "?w=780&h=500&fit=crop&fm=webp&q=60"
    )

    requisicao = Request(
        url,
        headers={"User-Agent": "Mozilla/5.0"}
    )

    with urlopen(requisicao, timeout=30) as resposta:
        dados = resposta.read()

    if dados[:4] != b"RIFF" or dados[8:12] != b"WEBP":
        raise RuntimeError(f"Imagem WebP inválida: {nome}")

    arquivo = pasta / nome
    arquivo.write_bytes(dados)

    print(f"{nome}: {len(dados) / 1024:.1f} KiB")

print("Quatro imagens WebP verificadas com sucesso.")
PY

