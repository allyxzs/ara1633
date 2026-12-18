.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1633 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1633 demo
grafico:
	./bin/ara1633 grafico assets/grafico.svg
serve:
	./bin/ara1633 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara1633 grafico /tmp/ara1633-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1633-grafico-check.svg
	./bin/ara1633 demo > /dev/null
	./bin/ara1633 explore exemplo/entrada.json > /dev/null
clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
