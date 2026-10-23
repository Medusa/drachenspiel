build:
	# HTML index
	pandoc \
		-f gfm+hard_line_breaks-ascii_identifiers \
		--metadata=pagetitle:"Drachenspiel - Home" \
		-t html \
		-s \
		--css style.css \
        -H docs/header.html \
		src/index.md src/_footer.md > docs/index.html
	# Rules
	pandoc \
		-f gfm+hard_line_breaks-ascii_identifiers \
		--metadata=pagetitle:"Drachenspiel - Regolamento" \
		-t html \
		-s \
		--css ../style.css \
        -H docs/header.html \
		src/game/index.md src/_footer.md > docs/game/index.html
	# Design notes
	pandoc \
		-f gfm+hard_line_breaks-ascii_identifiers \
		--metadata=pagetitle:"Drachenspiel - Note di design" \
		-t html \
		-s \
		--css ../style.css \
        -H docs/header.html \
		src/notes/index.md src/_footer.md > docs/notes/index.html
	# Changelog
	pandoc \
		-f gfm+hard_line_breaks-ascii_identifiers \
		--metadata=pagetitle:"Drachenspiel - Changelog" \
		-t html \
		-s \
		--css ../style.css \
        -H docs/header.html \
		changelog.md src/_footer.md > docs/changelog/index.html
	# Generator
	pandoc \
		-f gfm+hard_line_breaks-ascii_identifiers \
		--metadata=pagetitle:"Drachenspiel - Generatore di scenari" \
		-t html \
		-s \
		--css ../style.css \
        -H docs/header.html \
		src/generator/index.md src/_footer.md > docs/generator/index.html
	# Dice roller
	pandoc \
		-f gfm+hard_line_breaks-ascii_identifiers \
		--metadata=pagetitle:"Drachenspiel - Dice roller" \
		-t html \
		-s \
		--css ../style.css \
        -H docs/header.html \
		src/roller/index.md src/_footer.md > docs/roller/index.html
	cp src/roller/roller.js docs/roller/
    # Soundtrack
	pandoc \
		-f gfm+hard_line_breaks-ascii_identifiers \
		--metadata=pagetitle:"Drachenspiel - Soundtrack" \
		-t html \
		-s \
		--css ../style.css \
        -H docs/header.html \
		src/soundtrack/index.md src/_footer.md > docs/soundtrack/index.html
	# Copy media files
	cp src/media/* docs/media/

serve:
	@echo "Serving http://127.0.0.1:8000/"
	cd docs; python3 -m http.server

# Tool to download the Google Webfont and host it on the server
cd docs/fonts && wget "https://gwfh.mranftl.com/api/fonts/ubuntu-condensed?download=zip&subsets=latin&variants=regular&formats=woff2,woff,ttf,svg,eot" -O ubuntu-condensed.zip && unzip ubuntu-condensed.zip && rm ubuntu-condensed.zip
