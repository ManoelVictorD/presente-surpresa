# Rollback

O deploy é o workflow de Pages a partir da branch main. Para reverter,
reverta o commit problemático no GitHub e o workflow republica a versão
anterior. Recordes locais não são afetados por rollback, pois a chave de
storage é versionada e a leitura é sanitizada.
