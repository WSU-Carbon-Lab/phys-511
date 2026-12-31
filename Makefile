.PHONY: install docs docs-serve check check-figure outputs clean

# Install all dependencies
install:
	uv sync --all-groups

# Build the static documentation site into site/
docs:
	uv run mkdocs build

# Serve the documentation locally with live reload
docs-serve:
	uv run mkdocs serve

# Run the Python lessons and compare the output with the pages
check:
	uv run scripts/check_code_blocks.py

# Compare the scattering drawn on the home page with known results (needs Node)
check-figure:
	node scripts/check_scattering.mjs

# Run the lessons and store their text, tables and figures on the pages
outputs:
	uv run scripts/check_code_blocks.py --write

# Remove the built site directory
clean:
	rm -rf site/
