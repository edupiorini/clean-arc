export enum AnnotationTypeEnum {
  OBJ_DET = "object-detection",
  CLASSIFICATION = "classification",
  MULTICLASSIFICATION = "multiclassification",
}

export type AnnotationType = Readonly<{
  value: AnnotationTypeEnum;
}>;

function newAnnotationType(value: AnnotationTypeEnum): AnnotationType {
  return { value };
}

function create(value: string): AnnotationType {
  const newValue = value.toLowerCase();
  switch (newValue) {
    case AnnotationTypeEnum.OBJ_DET:
      return newAnnotationType(AnnotationTypeEnum.OBJ_DET);
    case AnnotationTypeEnum.CLASSIFICATION:
      return newAnnotationType(AnnotationTypeEnum.CLASSIFICATION);
    case AnnotationTypeEnum.MULTICLASSIFICATION:
      return newAnnotationType(AnnotationTypeEnum.MULTICLASSIFICATION);

    default:
      throw new Error(`Invalid AnnotationType value: ${value}`);
  }
}

function toString(entity: AnnotationType): string {
  const entityString = entity.value.toString();

  return entityString;
}

export const AnnotationTypeModule = {
  create,
  toString,
};
