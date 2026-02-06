export interface BlogPost {
    id: string;
    slug: string;
    title: string;
    excerpt: string;
    content: string;
    date: string;
    category: 'Recette' | 'Histoire' | 'Guide' | 'Bien-être';
    image: string;
    author: string;
    recipe?: {
        prepTime: string;
        cookTime: string;
        servings: number;
        ingredients: string[];
        instructions: string[];
    };
}

export const blogPosts: BlogPost[] = [
    {
        id: '1',
        slug: 'risotto-au-safran-de-taliouine',
        title: 'Risotto à l\'Or Rouge de Taliouine : Le Secret des Chefs',
        excerpt: 'Découvrez comment réaliser un risotto crémeux sublimé par l\'intensity du safran Grade 1 de l\'Anti-Atlas.',
        category: 'Recette',
        date: '2024-02-01',
        image: '/risotto-or-rouge-taliouine.png',
        content: `Le risotto au safran est bien plus qu'un plat, c'est une célébration des sens. La clé réside dans la qualité du safran et la patience de l'infusion.

### Pourquoi le safran de Taliouine ?
Contrairement aux safrans industriels, notre safran en filaments possède une concentration en safranal qui explose en bouche. Une petite pincée suffit à transformer un riz Arborio en un chef-d'œuvre doré.`,
        recipe: {
            prepTime: '15 min',
            cookTime: '20 min',
            servings: 4,
            ingredients: [
                '320g de riz Arborio',
                '0.1g de safran de Taliouine (15 filaments)',
                '1L de bouillon de légumes chaud',
                '1 échalote ciselée',
                '10cl de vin blanc sec',
                '40g de parmesan râpé',
                '30g de beurre froid'
            ],
            instructions: [
                'Faites infuser le safran dans un peu de bouillon chaud pendant 15 min.',
                'Faites revenir l\'échalote dans l\'huile d\'olive.',
                'Nacrez le riz, déglacez au vin blanc.',
                'Ajoutez le bouillon louche après louche.',
                'Versez l\'infusion de safran à mi-cuisson.',
                'Terminez avec le beurre et le parmesan hors du feu.'
            ]
        }
    },
    {
        id: '4',
        slug: 'tajine-agneau-pruneaux-safran',
        title: 'Tajine d\'Agneau aux Pruneaux et au Safran Pur',
        excerpt: 'Le classique des classiques marocains. Un équilibre parfait entre le sucré des pruneaux et la noblesse du safran.',
        category: 'Recette',
        date: '2024-02-03',
        image: '/tajine-agneau-pruneaux-safran.png',
        content: `Le secret d'un bon tajine réside dans la cuisson lente et l'infusion des épices. Le safran de Taliouine apporte ici cette couleur ambrée et cette profondeur terreuse inimitable.`,
        recipe: {
            prepTime: '20 min',
            cookTime: '1h 30 min',
            servings: 6,
            ingredients: [
                '1.5kg d\'épaule d\'agneau en morceaux',
                '20 filaments de safran de Taliouine',
                '250g de pruneaux',
                '2 oignons émincés',
                '1 bâton de cannelle',
                '1 cuillère à café de gingembre',
                '50g d\'amandes frites'
            ],
            instructions: [
                'Mariner l\'agneau avec le safran infusé, le gingembre et l\'huile d\'olive.',
                'Faire revenir les oignons et la viande dans un tajine ou une cocotte.',
                'Couvrir d\'eau à mi-hauteur et ajouter la cannelle.',
                'Laisser mijoter à feu doux pendant 1 heure.',
                'Ajouter les pruneaux et une cuillère de miel.',
                'Poursuivre la cuisson 20 min jusqu\'à ce que la sauce soit mielleuse.',
                'Garnir d\'amandes croquantes avant de servir.'
            ]
        }
    },
    {
        id: '5',
        slug: 'poulet-mhammer-safran',
        title: 'Poulet M\'hammer au Safran et Citrons Confits',
        excerpt: 'L\'emblème des fêtes marocaines. Une peau dorée au safran et une sauce "Dagmira" onctueuse.',
        category: 'Recette',
        date: '2024-02-02',
        author: 'Lalla Fatéma',
        image: '/poulet-mhammer.png',
        content: `La "Dagmira" est la base de ce plat : une purée d'oignons confits au safran qui enrobe le poulet rôti. C'est ici que la qualité Grade 1 de notre safran fait la différence.`,
        recipe: {
            prepTime: '30 min',
            cookTime: '1h',
            servings: 4,
            ingredients: [
                '1 beau poulet fermier',
                '15 filaments de safran',
                '2 citrons confits',
                '100g d\'olives violettes',
                '3 oignons rouges hachés',
                'Persil et coriandre hachés'
            ],
            instructions: [
                'Frotter le poulet avec la chermoula (safran, ail, herbes, épices).',
                'Cuire le poulet avec les oignons dans un grand volume d\'eau.',
                'Retirer le poulet une fois cuit et le faire dorer au four.',
                'Faire réduire la sauce avec les oignons jusqu\'à l\'obtention d\'une crème épaisse.',
                'Ajouter les citrons et les olives en fin de réduction.',
                'Servir le poulet sur son lit de sauce.'
            ]
        }
    },
    {
        id: '6',
        slug: 'pastilla-fruits-de-mer-safran',
        title: 'Pastilla aux Fruits de Mer parfumée au Safran',
        excerpt: 'Une version luxueuse de la pastilla où le safran vient sublimer les saveurs iodées des crevettes et du calamar.',
        category: 'Recette',
        date: '2024-02-01',
        author: 'Chef Amina',
        image: '/pastilla-fruits-de-mer.png',
        content: `Le safran ne se marie pas qu'avec la viande. Son association avec les fruits de mer est une révélation gastronomique, apportant une note florale qui équilibre le piquant de la harissa.`,
        recipe: {
            prepTime: '45 min',
            cookTime: '25 min',
            servings: 8,
            ingredients: [
                '500g de crevettes roses',
                '500g de calamar',
                '12 feuilles de pastilla',
                '10 filaments de safran infusés',
                'Vermicelle de riz',
                'Champignons noirs'
            ],
            instructions: [
                'Poêler les fruits de mer avec de l\'ail, du safran et du piment.',
                'Mélanger avec le vermicelle cuit et les champignons.',
                'Dresser les feuilles de pastilla dans un moule rond.',
                'Garnir avec la préparation.',
                'Refermer et badigeonner de beurre safrané.',
                'Cuire au four jusqu\'à ce que la pâte soit bien croustillante.'
            ]
        }
    },
    {
        id: '7',
        slug: 'the-safran-taliouine',
        title: 'Atay b\'Zâafaran : Le Rituel de Taliouine',
        excerpt: 'Oubliez la menthe un instant. Découvrez la tisane royale au safran, boisson de bienvenue et de bien-être.',
        category: 'Recette',
        image: '/atay-zaafaran-rituel-taliouine.png',
        content: `À Taliouine, on accueille les invités avec un thé vert infusé au safran. C'est une boisson apaisante, digestive et incroyablement élégante en fin de repas.`,
        recipe: {
            prepTime: '5 min',
            cookTime: '10 min',
            servings: 4,
            ingredients: [
                '2 cuillères de thé vert Gunpowder',
                '8 filaments de safran de Taliouine',
                'Eau bouillante',
                'Sucre selon les goûts'
            ],
            instructions: [
                'Rincer le thé vert à l\'eau bouillante.',
                'Ajouter le thé rincé et le safran dans la théière.',
                'Verser l\'eau bouillante.',
                'Laisser infuser 5 à 7 minutes sans faire bouillir à nouveau.',
                'Servir en levant la théière pour faire mousser.'
            ]
        }
    },
    {
        id: '8',
        slug: 'haloua-chebakia-safran',
        title: 'Chebakia Royale au Safran Pur',
        excerpt: 'Le secret des meilleures pâtisseries du Ramadan réside dans l\'utilisation de vrai safran en filaments.',
        category: 'Recette',
        date: '2024-01-28',
        author: 'Lalla Fatéma',
        image: '/Gemini_Generated_Image_bgtxcrbgtxcrbgtx.png',
        content: `Beaucoup utilisent des colorants artificiels, mais la véritable Chebakia tire sa couleur et son parfum unique du safran de l'Anti-Atlas.`,
        recipe: {
            prepTime: '1h',
            cookTime: '30 min',
            servings: 20,
            ingredients: [
                '1kg de farine',
                '150g de sésame grillé et moulu',
                '10 filaments de safran infusés dans du vinaigre',
                'Miel pur',
                'Eau de fleur d\'oranger'
            ],
            instructions: [
                'Préparer la pâte avec tous les ingrédients.',
                'Découper et plier en forme de fleur.',
                'Frire jusqu\'à dorure.',
                'Plonger immédiatement dans le miel chaud parfumé au safran.',
                'Saupoudrer de sésame.'
            ]
        }
    },
    {
        id: '2',
        slug: 'histoire-du-safran-marocain',
        title: 'L\'Histoire du Safran au Maroc : Entre Tradition et Modernité',
        excerpt: 'Voyagez à travers les siècles pour comprendre pourquoi Taliouine est devenue la capitale mondiale du safran.',
        category: 'Histoire',
        date: '2024-01-25',
        author: 'Equipe Héritage',
        image: '/Gemini_Generated_Image_chz639chz639chz6.png',
        content: `Le safran n'est pas originaire du Maroc, mais c'est ici qu'il a trouvé sa terre d'élection. Rapporté par les caravanes commerciales il y a plus de mille ans, il s'est parfaitement adapté au climat de l'Anti-Atlas.

### Un Savoir-faire Ancestral
À Taliouine, la récolte est un rituel familial. Chaque fleur est cueillie à la main à l'aube, avant que le soleil ne brûle les stigmates. Ce travail d'orfèvre explique la rareté et le prestige de notre "Or Rouge".`
    },
    {
        id: '3',
        slug: 'reconnaitre-vrai-safran',
        title: 'Comment reconnaître le vrai safran du faux : Le Guide Ultime',
        excerpt: 'Arnaques, colorants, herbes séchées... Apprenez à ne plus vous faire piéger lors de vos achats.',
        category: 'Guide',
        date: '2024-01-15',
        author: 'Expert Qualité',
        image: '/Gemini_Generated_Image_aa8076aa8076aa80.png',
        content: `Le safran est l'épice la plus falsifiée au monde. Pour garantir une expérience gastronomique réelle, il faut savoir identifier les signes de pureté.

### Le test de l'eau
Plongez un filament dans de l'eau tiède. Le vrai safran colorera l'eau lentement en jaune doré, mais le filament lui-même restera rouge. Si le filament devient blanc ou si l'eau devient rouge instantanément, c'est une contrefaçon.`
    },
    {
        id: '9',
        slug: 'bienfaits-sante-safran',
        title: 'Le Safran : Un Allié précieux pour votre Santé',
        excerpt: 'Antioxydant, antidépresseur naturel, aide à la digestion... Pourquoi le safran est surnommé "l\'épice de la joie".',
        category: 'Bien-être',
        date: '2024-01-10',
        author: 'Equipe Héritage',
        image: '/Safran-03.jpg.webp',
        content: `Depuis l'Antiquité, le safran est utilisé pour ses propriétés médicinales. Des études modernes confirment aujourd'hui ce que les habitants de Taliouine savent depuis des générations.

### Un Anti-stress Naturel
Le safranal contenu dans les filaments aide à réguler l'humeur en agissant sur le système nerveux. Une cure de tisane au safran est idéale pendant les périodes de fatigue ou de stress.`
    },
    {
        id: '10',
        slug: 'grade-1-iso-explication',
        title: 'Comprendre le Safran Grade 1 (Norme ISO 3632)',
        excerpt: 'Tout savoir sur les tests de laboratoire qui certifient la qualité supérieure de notre safran de Taliouine.',
        category: 'Guide',
        date: '2024-01-05',
        author: 'Expert Qualité',
        image: '/Gemini_Generated_Image_aa8076aa8076aa80.png',
        content: `La qualité du safran ne se juge pas qu'au regard. Elle se mesure scientifiquement. Notre safran est classé Grade 1, la catégorie la plus haute au monde.

### Crocine, Picrocrocine et Safranal
Ces trois composés mesurent respectivement le pouvoir colorant, l'amertume et le parfum. Le Grade 1 exige des niveaux d'excellence que seule une terre comme celle de Taliouine peut offrir naturellement sans additifs.`
    }
];
