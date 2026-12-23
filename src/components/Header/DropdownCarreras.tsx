import React from "react";
import { ChevronDownIcon } from "@chakra-ui/icons";
import {
  Button,
  Icon,
  Image,
  Link,
  Popover,
  PopoverBody,
  PopoverContent,
  PopoverTrigger,
  SimpleGrid,
  Tooltip,
  Box,
  Text,
  Badge,
  useColorModeValue,
  BadgeProps,
  useDisclosure,
} from "@chakra-ui/react";
import { motion } from "framer-motion";
import { CARRERAS } from "../../carreras";
import { Facultad, FACULTADES, TODOS_LOS_PLANES } from "../../facultades";
import { GraphContext, UserContext } from "../../MapContext";

const AnoBadge = ({
  ano,
  active,
  ...rest
}: { ano: number; active: boolean } & BadgeProps) => {
  const activeVariant = useColorModeValue("solid", "subtle");
  const commonProps = {
    mx: 1,
    px: 2,
    py: 0.5,
    variant: active ? activeVariant : "outline",
    textAlign: "center" as const,
    // Centrado con el texto (sino queda apoyado en la linea base, mas abajo que el titulo)
    verticalAlign: "middle",
    colorScheme: "gray",
    ...rest,
  };
  return (
    <Badge {...commonProps} fontSize="small">
      {ano}
    </Badge>
  );
};

// Componente para elegir carrera: grilla de facultades y, debajo, las carreras de la elegida
const DropdownCarreras = () => {
  const { user } = React.useContext(UserContext);
  const { changeCarrera } = React.useContext(GraphContext);
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [facultad, setFacultad] = React.useState<Facultad>();

  const carrera = React.useMemo(() => {
    const plan = TODOS_LOS_PLANES.find((p) =>
      p.planes.includes(user.carrera.id),
    );
    const { nombre = "", nombrecorto = "" } = plan || {};
    return { nombre, nombrecorto, plan };
  }, [user.carrera.id]);

  // Al abrir, arranca en la facultad de la carrera actual
  const seleccionada =
    facultad ??
    FACULTADES.find((f) => carrera.plan && f.planes.includes(carrera.plan)) ??
    FACULTADES[0]!;

  const elegir = (id: string) => {
    onClose();
    setFacultad(undefined);
    // Cambiar de carrera rearma todo el grafo y traba el hilo: esperamos a que termine la animacion de cierre
    setTimeout(() => changeCarrera(id), 200);
  };

  // Mide la lista de carreras para animar el cambio de alto al cambiar de facultad
  const listaRef = React.useRef<HTMLDivElement>(null);
  const [altoLista, setAltoLista] = React.useState<number | "auto">("auto");
  React.useLayoutEffect(() => {
    const el = listaRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setAltoLista(el.offsetHeight));
    ro.observe(el);
    return () => ro.disconnect();
  }, [isOpen]);

  const menuBg = useColorModeValue("white", "gray.700");
  const subtitleColor = useColorModeValue("gray.500", "gray.400");

  return (
    <Box minW={0} display="flex" alignItems="center">
      <Popover
        isOpen={isOpen}
        onOpen={onOpen}
        onClose={() => {
          onClose();
          setFacultad(undefined);
        }}
        placement="bottom-end"
      >
        <Tooltip
          placement="bottom"
          label={
            user.carrera.beta && (
              <Box fontSize="xs">
                <Text>Los planes nuevos cambian todo el tiempo.</Text>
                <Text>
                  Esto puede estar desactualizado frente a los últimos anuncios.
                </Text>
                <Text>
                  Haceme saber si falta alguna actualización sustancial del
                  plan.
                </Text>
              </Box>
            )
          }
        >
          {/* Box intermedio: Tooltip y PopoverTrigger necesitan cada uno su ref */}
          <Box minW={0} maxW="100%">
            <PopoverTrigger>
              <Button
                colorScheme="whiteAlpha"
                variant="outline"
                color="white"
                borderRadius="md"
                size={{ base: "sm", md: "md" }}
                mr={{ base: 0, md: 2 }}
                maxW="100%"
                rightIcon={<ChevronDownIcon />}
              >
                {user.carrera.beta && (
                  <Badge variant="subtle" mr={1} colorScheme="purple">
                    BETA
                  </Badge>
                )}
                <Box
                  as="span"
                  overflow="hidden"
                  textOverflow="ellipsis"
                  display={{ base: "inline", md: "none" }}
                >
                  {carrera.nombrecorto}
                </Box>
                <Box
                  as="span"
                  overflow="hidden"
                  textOverflow="ellipsis"
                  display={{ base: "none", md: "inline" }}
                >
                  {carrera.nombre}
                </Box>
                <AnoBadge ano={user.carrera.ano} active={true} />
              </Button>
            </PopoverTrigger>
          </Box>
        </Tooltip>
        <PopoverContent w="28rem" maxW="95vw" bg={menuBg}>
          <PopoverBody
            maxH={{ base: "70vh", md: "80vh" }}
            overflowY="auto"
            // Reserva el lugar de la scrollbar: sino la grilla se corre cuando aparece
            sx={{ scrollbarGutter: "stable" }}
          >
            <SimpleGrid columns={{ base: 2, md: 3 }} spacing={2}>
              {FACULTADES.map((f) => (
                <Button
                  key={f.nombre}
                  aria-pressed={f === seleccionada}
                  size="sm"
                  h="auto"
                  py={2}
                  whiteSpace="normal"
                  flexDirection="column"
                  fontSize="xs"
                  fontWeight="normal"
                  colorScheme={f === seleccionada ? "blue" : "gray"}
                  variant={f === seleccionada ? "solid" : "outline"}
                  // solid no tiene borde: sin esto la fila se achica 2px al seleccionarla
                  borderWidth="1px"
                  borderColor={f === seleccionada ? "transparent" : undefined}
                  onClick={() => setFacultad(f)}
                >
                  {/* Fondo blanco: varios logos son oscuros o transparentes */}
                  <Image
                    src={`${process.env.PUBLIC_URL}/facultades/${f.logo}`}
                    alt=""
                    h={8}
                    maxW="100%"
                    objectFit="contain"
                    bg="white"
                    borderRadius="sm"
                    p={0.5}
                    mb={1}
                  />
                  {f.nombre}
                </Button>
              ))}
            </SimpleGrid>
            <motion.div
              initial={false}
              animate={{ height: altoLista }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              style={{ overflow: "hidden" }}
            >
              <div ref={listaRef}>
                <Text
                  pt={4}
                  mb={1}
                  textTransform="uppercase"
                  letterSpacing="wider"
                  fontSize="0.65rem"
                  fontWeight="semibold"
                  color={subtitleColor}
                >
                  Carreras de la {seleccionada.nombre}
                </Text>
                {seleccionada.planes.flatMap((p) =>
                  p.planes.map((id) => {
                    const active = id === user.carrera.id;
                    return (
                      <Button
                        key={id}
                        aria-pressed={active}
                        colorScheme={active ? "blue" : "gray"}
                        variant={active ? "solid" : "ghost"}
                        w="100%"
                        h="auto"
                        py={2.5}
                        px={2}
                        justifyContent="space-between"
                        fontWeight={active ? "bold" : "normal"}
                        onClick={() => elegir(id)}
                      >
                        <Text noOfLines={1}>{p.nombre}</Text>
                        <AnoBadge
                          flexShrink={0}
                          active={active}
                          // Sobre el fondo azul, el badge toma el color del texto del boton
                          {...(active && {
                            bg: "blackAlpha.200",
                            color: "inherit",
                          })}
                          ano={CARRERAS.find((c) => c.id === id)?.ano ?? 0}
                        />
                      </Button>
                    );
                  }),
                )}
              </div>
            </motion.div>
          </PopoverBody>
        </PopoverContent>
      </Popover>
      <Tooltip
        closeOnClick
        hasArrow
        label="Plan de Estudios"
        placement="bottom"
      >
        <Link
          display={{ base: "none", md: "inline" }}
          color="white"
          href={user.carrera.link}
          isExternal
        >
          <Icon boxSize={{ base: 5, md: 6 }} viewBox="0 0 512 512">
            <path
              fill="currentColor"
              d="M496 128v16a8 8 0 0 1-8 8h-24v12c0 6.627-5.373 12-12 12H60c-6.627 0-12-5.373-12-12v-12H24a8 8 0 0 1-8-8v-16a8 8 0 0 1 4.941-7.392l232-88a7.996 7.996 0 0 1 6.118 0l232 88A8 8 0 0 1 496 128zm-24 304H40c-13.255 0-24 10.745-24 24v16a8 8 0 0 0 8 8h464a8 8 0 0 0 8-8v-16c0-13.255-10.745-24-24-24zM96 192v192H60c-6.627 0-12 5.373-12 12v20h416v-20c0-6.627-5.373-12-12-12h-36V192h-64v192h-64V192h-64v192h-64V192H96z"
            />
          </Icon>
        </Link>
      </Tooltip>
    </Box>
  );
};

export default DropdownCarreras;
