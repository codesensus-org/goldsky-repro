for i in {1..100}; do
  yq -y ".dataSources.[0].context.attempt.data = $i" subgraph.yaml > subgraph.yaml.tmp
  mv subgraph.yaml.tmp subgraph.yaml
  yarn build
  goldsky subgraph deploy goldsky-repro/$i --path .
done
