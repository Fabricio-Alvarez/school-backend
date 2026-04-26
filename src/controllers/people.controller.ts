import { Request, Response } from "express";
import { peopleService } from "../services/people.service";

export const peopleController = {
  async lookup(req: Request, res: Response) {
    const { identificationNumber } = req.params as { identificationNumber: string };
    const result = await peopleService.lookupByIdentification(identificationNumber);

    if (!result.found) {
      return res.status(404).json({
        message:
          "No se encontró información para esta identificación. Debe ingresar el nombre manualmente.",
      });
    }

    return res.json({
      message: "Persona encontrada correctamente.",
      data: result,
    });
  },
};
