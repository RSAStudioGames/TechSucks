+++
title = "Local AI Hosting"
date = "2026-12-03T10:07:24Z"
author = "RSA"
tags = ["AI", "self-hosting"]
keywords = ["AI", "self-hosting"]
description = "Locally hosting your own AI tools"
showFullContent = false
readingTime = false
hideComments = false
+++

> Work in progress ¯\\\_(ツ)\_/¯

---

Guide on locally hosting your own AI tools </br>
I'll be using [UV](https://docs.astral.sh/uv/getting-started/installation/) rather than python's venv because I find it more convenient.

## [Text Gen Web UI](https://github.com/oobabooga/textgen/)
Text Generation Web UI is a wrapper for multiple inference engines, including Llama.cpp and ExLlama, a chat UI, as well as an API you can connect to your tools.

### 1. Installation

{{< code bash >}}
# Downloading Text Generation Web UI
git clone https://github.com/oobabooga/textgen/
cd textgen

# Virtual Environment Creation
uv venv

# Activating virtual environment - Linux/Mac
source .venv/bin/activate
# Activating virtual environment - Windows
.venv\Scripts\activate

# Installing Dependencies (choose the requirements file that matches your system)
uv pip install -r requirements/full/requirements.txt

# Running the server
uv run server.py --listen --api
{{< /code >}}

UV will automatically activate the virtual environment for you when running `uv run server.py` so you don't need to manually activate it yourself every time afterwards. Additionally, the `--listen` and `--api` flags will share the server to your local network (and VPNs such as Tailscale) so you can access the web UI from other devices.

If you want to keep the server running in the background without needing to create a service for it, I recommend using `tmux` so you can leave it running in the background in its own session.

`requirements.txt` is for Nvidia cards, `requirements_amd.txt` is for AMD cards, etc.

You can find the full list of requirements in `textgen/requirements/full/`

Connect to the web UI on `http://<YOUR-DEVICE-IP>:7860` or the API on `http://<YOUR-DEVICE-IP>:5000`

### 2. Adding & Loading Models
Download models your chosen backend supports to `textgen/user_data/models/`. Choose one that meets your needs and hardware requirements. </br>
Inkling 2 Mini Q4KM needs about 17GB of memory just to fit the model.

{{< code bash >}}
# wget
wget -c -P textgen/user_data/models 'https://huggingface.co/unsloth/Inkling-2-Mini-GGUF/resolve/main/Inkling-2-Mini-UD-Q4_K_M.gguf'

# curl
cd textgen/user_data/models/
curl -L -o Inkling-2-Mini-UD-Q4_K_M.gguf https://huggingface.co/unsloth/Inkling-2-Mini-GGUF/resolve/main/Inkling-2-Mini-UD-Q4_K_M.gguf

# HuggingFace CLI
cd textgen/user_data/models/
hf download hf://unsloth/Inkling-2-Mini-GGUF/Inkling-2-Mini-UD-Q4_K_M.gguf
{{< /code >}}

Navigate to the `Model` tab in the web UI, click the refresh icon, check the dropdown for the model you want to run, then click `Load`.

Once loaded, you can navigate to the `Chat` tab and start using your locally run model.

### Additional Info
The default port for the web UI is `7860`.

Your API port is `5000`. It supports a standard OpenAI/Anthropic compatible API. </br>
If you need to change the API port, you can do so using the `--api-port ####` flag. 
